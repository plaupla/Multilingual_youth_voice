<?php

namespace MediaWiki\Extension\MultilingualYouthVoice;

use MediaWiki\Http\HttpRequestFactory;

/**
 * Talks to any OpenAI-compatible chat endpoint (SEA-LION API, Cloudflare Workers AI,
 * Ollama, vLLM...). Asks the model for Indonesian and English drafts plus a list of
 * words it is unsure about, as JSON.
 */
class ModelClient {
	/** @var HttpRequestFactory */
	private $http;
	/** @var string */
	private $endpoint;
	/** @var string */
	private $apiKey;
	/** @var string */
	private $model;
	/** @var int */
	private $timeout;
	/** @var array */
	private $glossary;
	/** @var string */
	private $languageName;

	public function __construct(
		HttpRequestFactory $http, string $endpoint, string $apiKey, string $model,
		int $timeout, array $glossary, string $languageName
	) {
		$this->http = $http;
		$this->endpoint = rtrim( $endpoint, '/' );
		$this->apiKey = $apiKey;
		$this->model = $model;
		$this->timeout = $timeout;
		$this->glossary = $glossary;
		$this->languageName = $languageName;
	}

	public function getModelName(): string {
		return $this->endpoint === 'demo' ? 'demo (no model)' : $this->model;
	}

	/**
	 * @param array $fields keys 'title', 'ask', 'text' => local-language text (may be empty)
	 * @param string $variety e.g. "Banyumasan (ngapak)"
	 * @param string $question the wikithon question, for context
	 * @return array [ 'drafts' => [...], 'flags' => [...] ]
	 * @throws ModelException
	 */
	public function draft( array $fields, string $variety, string $question ): array {
		if ( $this->endpoint === 'demo' ) {
			return DemoDrafts::make( $fields );
		}
		$messages = [
			[ 'role' => 'system', 'content' => $this->systemPrompt( $variety ) ],
			[ 'role' => 'user', 'content' => $this->userPrompt( $fields, $question ) ],
		];
		$lastError = '';
		// One retry if the model returns something that is not the JSON we asked for.
		for ( $try = 0; $try < 2; $try++ ) {
			$content = $this->chat( $messages );
			$parsed = $this->parse( $content );
			if ( $parsed !== null ) {
				return $this->normalise( $parsed, $fields );
			}
			$lastError = 'The model did not return valid JSON.';
			$messages[] = [ 'role' => 'assistant', 'content' => $content ];
			$messages[] = [ 'role' => 'user', 'content' => 'Reply again with only the JSON object, nothing else.' ];
		}
		throw new ModelException( $lastError );
	}

	private function systemPrompt( string $variety ): string {
		$lang = $this->languageName;
		$p = "You help young people in Indonesia take part in a community wiki. "
			. "They write in $lang" . ( $variety !== '' ? " ($variety)" : '' ) . ". "
			. "Translate their writing into Indonesian and into English.\n"
			. "Rules:\n"
			. "- Translate faithfully. Keep their meaning, tone and examples. Do not summarise, add ideas, correct opinions or make it more formal than it is.\n"
			. "- Keep names of places, schools and people as written.\n"
			. "- If a word is dialect, slang, or could mean more than one thing, list it in \"flags\" with up to three possible meanings, the one you used first.\n"
			. "- If a field is empty, return empty strings for it.\n"
			. "- Reply with only one JSON object in this shape, no other text:\n"
			. '{"title":{"id":"","en":""},"ask":{"id":"","en":""},"text":{"id":"","en":""},'
			. '"flags":[{"word":"","used_id":"","used_en":"","options":[{"id":"","en":"","note":""}]}]}';
		if ( $this->glossary ) {
			$p .= "\nCommunity glossary ($lang => Indonesian):";
			foreach ( $this->glossary as $word => $meaning ) {
				$p .= "\n- $word => $meaning";
			}
		}
		return $p;
	}

	private function userPrompt( array $fields, string $question ): string {
		$p = '';
		if ( $question !== '' ) {
			$p .= "The wikithon question they are answering (for context only, do not translate):\n$question\n\n";
		}
		$p .= "Title:\n" . ( $fields['title'] ?? '' ) . "\n\n";
		$p .= "Main ask (one sentence):\n" . ( $fields['ask'] ?? '' ) . "\n\n";
		$p .= "Full response:\n" . ( $fields['text'] ?? '' );
		return $p;
	}

	/**
	 * @return string the model's reply text
	 * @throws ModelException
	 */
	private function chat( array $messages ): string {
		$body = json_encode( [
			'model' => $this->model,
			'messages' => $messages,
			'temperature' => 0.2,
		], JSON_UNESCAPED_UNICODE );
		$req = $this->http->create( $this->endpoint . '/chat/completions', [
			'method' => 'POST',
			'postData' => $body,
			'timeout' => $this->timeout,
		], __METHOD__ );
		$req->setHeader( 'Content-Type', 'application/json' );
		if ( $this->apiKey !== '' ) {
			$req->setHeader( 'Authorization', 'Bearer ' . $this->apiKey );
		}
		$status = $req->execute();
		$code = $req->getStatus();
		if ( !$status->isOK() || $code < 200 || $code >= 300 ) {
			// Do not pass the endpoint's full reply to the browser; log it instead.
			wfDebugLog( 'MultilingualYouthVoice', "Model call failed: HTTP $code " . substr( (string)$req->getContent(), 0, 500 ) );
			throw new ModelException( $code === 429 ? 'busy' : "HTTP $code" );
		}
		$data = json_decode( (string)$req->getContent(), true );
		$content = $data['choices'][0]['message']['content'] ?? null;
		if ( !is_string( $content ) ) {
			throw new ModelException( 'Unexpected reply from the model endpoint.' );
		}
		return $content;
	}

	/**
	 * Pulls the JSON object out of the reply, allowing for ```json fences,
	 * <think> blocks from reasoning models, or a sentence before the JSON.
	 */
	private function parse( string $content ): ?array {
		$content = preg_replace( '/<think>.*?<\/think>/s', '', $content );
		$start = strpos( $content, '{' );
		$end = strrpos( $content, '}' );
		if ( $start === false || $end === false || $end < $start ) {
			return null;
		}
		$json = json_decode( substr( $content, $start, $end - $start + 1 ), true );
		return is_array( $json ) ? $json : null;
	}

	private function normalise( array $p, array $fields ): array {
		$drafts = [];
		foreach ( [ 'title', 'ask', 'text' ] as $k ) {
			$drafts[$k] = [
				'id' => ( $fields[$k] ?? '' ) === '' ? '' : trim( (string)( $p[$k]['id'] ?? '' ) ),
				'en' => ( $fields[$k] ?? '' ) === '' ? '' : trim( (string)( $p[$k]['en'] ?? '' ) ),
			];
		}
		$flags = [];
		foreach ( array_slice( (array)( $p['flags'] ?? [] ), 0, 8 ) as $f ) {
			if ( !is_array( $f ) || empty( $f['word'] ) ) {
				continue;
			}
			$opts = [];
			foreach ( array_slice( (array)( $f['options'] ?? [] ), 0, 3 ) as $o ) {
				if ( is_array( $o ) ) {
					$opts[] = [
						'id' => (string)( $o['id'] ?? '' ),
						'en' => (string)( $o['en'] ?? '' ),
						'note' => (string)( $o['note'] ?? '' ),
					];
				}
			}
			$flags[] = [
				'word' => (string)$f['word'],
				'used_id' => (string)( $f['used_id'] ?? '' ),
				'used_en' => (string)( $f['used_en'] ?? '' ),
				'options' => $opts,
			];
		}
		return [ 'drafts' => $drafts, 'flags' => $flags ];
	}
}
