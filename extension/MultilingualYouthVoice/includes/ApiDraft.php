<?php

namespace MediaWiki\Extension\MultilingualYouthVoice;

use MediaWiki\Api\ApiBase;
use MediaWiki\Api\ApiMain;
use MediaWiki\Http\HttpRequestFactory;
use Wikimedia\ParamValidator\ParamValidator;

/**
 * action=youthvoice-draft
 * Takes what a young person wrote in the local language and returns Indonesian and
 * English drafts for them to check. Nothing is saved here: the person saves the page
 * through the normal form, after checking.
 */
class ApiDraft extends ApiBase {
	private const MAX_TEXT = 6000;

	/** @var HttpRequestFactory */
	private $http;
	/** @var \Config */
	private $config;

	public function __construct( ApiMain $main, $moduleName, HttpRequestFactory $http, $config ) {
		parent::__construct( $main, $moduleName );
		$this->http = $http;
		$this->config = $config;
	}

	public function execute() {
		$user = $this->getUser();
		if ( !$user->isRegistered() ) {
			$this->dieWithError( 'youthvoice-api-login', 'notloggedin' );
		}
		if ( $user->pingLimiter( 'youthvoice-draft' ) ) {
			$this->dieWithError( 'apierror-ratelimited' );
		}
		$p = $this->extractRequestParams();
		$fields = [
			'title' => trim( (string)$p['title'] ),
			'ask' => trim( (string)$p['ask'] ),
			'text' => trim( (string)$p['text'] ),
		];
		if ( mb_strlen( $fields['text'] ) > self::MAX_TEXT ) {
			$this->dieWithError( [ 'youthvoice-api-too-long', self::MAX_TEXT ], 'toolong' );
		}

		$endpoint = (string)$this->config->get( 'MultilingualYouthVoiceEndpoint' );
		$apiKey = (string)$this->config->get( 'MultilingualYouthVoiceApiKey' );
		if ( $endpoint !== 'demo' && $apiKey === '' && !preg_match( '#^https?://(localhost|127\.0\.0\.1)#', $endpoint ) ) {
			$this->dieWithError( 'youthvoice-api-nokey', 'nokey' );
		}
		$client = new ModelClient(
			$this->http,
			$endpoint,
			$apiKey,
			(string)$this->config->get( 'MultilingualYouthVoiceModel' ),
			(int)$this->config->get( 'MultilingualYouthVoiceTimeout' ),
			(array)$this->config->get( 'MultilingualYouthVoiceGlossary' ),
			(string)$this->config->get( 'MultilingualYouthVoiceLanguageName' )
		);
		try {
			$result = $client->draft( $fields, (string)$p['variety'], trim( (string)$p['question'] ) );
		} catch ( ModelException $e ) {
			$this->dieWithError(
				[ $e->getMessage() === 'busy' ? 'youthvoice-api-busy' : 'youthvoice-api-model', $e->getMessage() ],
				'modelerror'
			);
		}

		$r = $this->getResult();
		$r->addValue( null, $this->getModuleName(), [
			'model' => $client->getModelName(),
			'drafts' => $result['drafts'],
			'flags' => $result['flags'],
		] );
		// Keep flags a JSON list even when empty.
		$r->addIndexedTagName( [ $this->getModuleName(), 'flags' ], 'flag' );
	}

	public function mustBePosted() {
		return true;
	}

	public function needsToken() {
		return 'csrf';
	}

	public function isWriteMode() {
		return false;
	}

	public function getAllowedParams() {
		return [
			'text' => [ ParamValidator::PARAM_TYPE => 'text', ParamValidator::PARAM_REQUIRED => true ],
			'title' => [ ParamValidator::PARAM_TYPE => 'string', ParamValidator::PARAM_DEFAULT => '' ],
			'ask' => [ ParamValidator::PARAM_TYPE => 'string', ParamValidator::PARAM_DEFAULT => '' ],
			'variety' => [ ParamValidator::PARAM_TYPE => 'string', ParamValidator::PARAM_DEFAULT => '' ],
			'question' => [ ParamValidator::PARAM_TYPE => 'text', ParamValidator::PARAM_DEFAULT => '' ],
		];
	}

	protected function getExamplesMessages() {
		return [
			'action=youthvoice-draft&text=Nyong+usul+ana+angkutan+sekolah+gratis.&variety=Banyumasan&token=123ABC'
				=> 'apihelp-youthvoice-draft-example-1',
		];
	}
}
