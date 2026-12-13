<?php
/**
 * Multilingual Youth Voice: standalone server helpers.
 * Plain PHP 7.4+ with the json, mbstring and curl extensions. No Composer, no database:
 * entries and the staff review are stored as JSON files in the data folder.
 */

const MYV_LANGS = [ 'jv', 'id', 'en' ];
const MYV_FIELDS = [ 'title', 'ask', 'text' ];
const MYV_LIMITS = [ 'title' => 200, 'ask' => 400, 'text' => 6000 ];
const MYV_STATUS = [ 'original', 'author', 'checked', 'edited', 'unchecked', 'empty' ];
const MYV_LANG_NAMES = [ 'jv' => 'Javanese', 'id' => 'Indonesian', 'en' => 'English' ];

function myv_config(): array {
	static $cfg = null;
	if ( $cfg !== null ) {
		return $cfg;
	}
	$file = is_file( __DIR__ . '/config.php' ) ? __DIR__ . '/config.php' : __DIR__ . '/config.example.php';
	$cfg = require $file;
	$env = [
		'endpoint' => 'MYV_ENDPOINT', 'api_key' => 'MYV_API_KEY', 'model' => 'MYV_MODEL',
		'timeout' => 'MYV_TIMEOUT', 'language_name' => 'MYV_LANGUAGE_NAME',
		'staff_key' => 'MYV_STAFF_KEY', 'data_dir' => 'MYV_DATA_DIR',
	];
	foreach ( $env as $key => $name ) {
		$v = getenv( $name );
		if ( $v !== false && $v !== '' ) {
			$cfg[$key] = $v;
		}
	}
	$cfg['endpoint'] = rtrim( (string)$cfg['endpoint'], '/' );
	$cfg['timeout'] = (int)$cfg['timeout'];
	return $cfg;
}

function myv_requirements(): array {
	$missing = [];
	foreach ( [ 'json', 'mbstring', 'curl' ] as $ext ) {
		if ( !extension_loaded( $ext ) ) {
			$missing[] = $ext;
		}
	}
	return $missing;
}

/** Sends a JSON reply and stops. */
function myv_reply( array $data, int $code = 200 ): void {
	http_response_code( $code );
	header( 'Content-Type: application/json; charset=utf-8' );
	header( 'Cache-Control: no-store' );
	header( 'X-Content-Type-Options: nosniff' );
	echo json_encode( $data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES );
	exit;
}

function myv_fail( string $error, int $code = 400 ): void {
	myv_reply( [ 'error' => $error ], $code );
}

/** Reads the JSON body of a POST request (at most 256 KB). */
function myv_body(): array {
	$raw = file_get_contents( 'php://input', false, null, 0, 262144 );
	$data = json_decode( (string)$raw, true );
	if ( !is_array( $data ) ) {
		myv_fail( 'bad-json' );
	}
	return $data;
}

function myv_str( $v, int $max ): string {
	if ( !is_string( $v ) ) {
		return '';
	}
	$v = trim( str_replace( "\0", '', $v ) );
	return mb_substr( $v, 0, $max );
}

// ---------- files ----------

function myv_dir( string $sub = '' ): string {
	$dir = rtrim( myv_config()['data_dir'], '/\\' ) . ( $sub !== '' ? '/' . $sub : '' );
	if ( !is_dir( $dir ) && !@mkdir( $dir, 0775, true ) && !is_dir( $dir ) ) {
		myv_fail( 'data-folder-not-writable', 500 );
	}
	return $dir;
}

/** Writes a file atomically: write to a temporary file, then rename. */
function myv_write( string $path, array $data ): void {
	$tmp = $path . '.' . bin2hex( random_bytes( 4 ) ) . '.tmp';
	$json = json_encode( $data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT );
	if ( $json === false || file_put_contents( $tmp, $json, LOCK_EX ) === false || !rename( $tmp, $path ) ) {
		@unlink( $tmp );
		myv_fail( 'could-not-save', 500 );
	}
}

function myv_read( string $path ): ?array {
	if ( !is_file( $path ) ) {
		return null;
	}
	$data = json_decode( (string)file_get_contents( $path ), true );
	return is_array( $data ) ? $data : null;
}

/** Simple per-visitor limit, counted in a small file per hashed IP address. */
function myv_rate_limit( string $kind, int $perHour ): void {
	if ( $perHour <= 0 ) {
		return;
	}
	$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
	$file = myv_dir( 'limits' ) . '/' . $kind . '-' . substr( hash( 'sha256', $ip ), 0, 16 ) . '.json';
	$now = time();
	$times = array_values( array_filter( myv_read( $file ) ?? [], function ( $t ) use ( $now ) {
		return is_int( $t ) && $t > $now - 3600;
	} ) );
	if ( count( $times ) >= $perHour ) {
		myv_fail( 'busy', 429 );
	}
	$times[] = $now;
	myv_write( $file, $times );
}

// ---------- entries ----------

function myv_clean_entry( array $e ): array {
	$orig = in_array( $e['orig'] ?? '', MYV_LANGS, true ) ? $e['orig'] : null;
	if ( $orig === null ) {
		myv_fail( 'bad-language' );
	}
	$v = [];
	$status = [];
	foreach ( MYV_LANGS as $l ) {
		foreach ( MYV_FIELDS as $f ) {
			$v[$l][$f] = myv_str( $e['v'][$l][$f] ?? '', MYV_LIMITS[$f] );
		}
		$s = $e['status'][$l] ?? 'empty';
		$status[$l] = in_array( $s, MYV_STATUS, true ) ? $s : 'empty';
	}
	$status[$orig] = 'original';
	if ( $v[$orig]['title'] === '' || $v[$orig]['text'] === '' ) {
		myv_fail( 'need-title-and-answer' );
	}
	// The Indonesian draft must have been read before saving, as in the form.
	if ( $status['id'] === 'unchecked' ) {
		myv_fail( 'indonesian-not-checked' );
	}
	$list = function ( $a, int $n, int $max ) {
		$out = [];
		foreach ( array_slice( is_array( $a ) ? $a : [], 0, $n ) as $x ) {
			$x = myv_str( $x, $max );
			if ( $x !== '' ) {
				$out[] = $x;
			}
		}
		return $out;
	};
	$flags = [];
	foreach ( array_slice( is_array( $e['flags'] ?? null ) ? $e['flags'] : [], 0, 8 ) as $f ) {
		if ( !is_array( $f ) || myv_str( $f['word'] ?? '', 60 ) === '' ) {
			continue;
		}
		$note = [];
		foreach ( MYV_LANGS as $l ) {
			$note[$l] = myv_str( $f['note'][$l] ?? '', 300 );
		}
		$flags[] = [ 'word' => myv_str( $f['word'], 60 ), 'note' => $note ];
	}
	$quotes = null;
	if ( is_array( $e['quotes'] ?? null ) ) {
		$quotes = [];
		foreach ( array_slice( $e['quotes'], 0, 10, true ) as $k => $q ) {
			foreach ( MYV_LANGS as $l ) {
				$quotes[myv_str( (string)$k, 40 )][$l] = myv_str( $q[$l] ?? '', 400 );
			}
		}
	}
	return [
		'author' => myv_str( $e['author'] ?? '', 60 ),
		'variety' => myv_str( $e['variety'] ?? '', 60 ),
		'orig' => $orig,
		'topics' => $list( $e['topics'] ?? [], 10, 40 ),
		'own' => $list( $e['own'] ?? [], 5, 40 ),
		'ideas' => $list( $e['ideas'] ?? [], 10, 40 ),
		'quotes' => $quotes,
		'v' => $v,
		'status' => $status,
		'main' => in_array( $e['main'] ?? '', MYV_LANGS, true ) ? $e['main'] : $orig,
		'flags' => $flags,
		'mismatch' => 0,
	];
}

function myv_save_entry( array $entry ): string {
	$id = 'e-' . gmdate( 'YmdHis' ) . '-' . bin2hex( random_bytes( 3 ) );
	$entry = [ 'id' => $id, 'saved' => gmdate( 'c' ) ] + $entry;
	myv_write( myv_dir( 'entries' ) . '/' . $id . '.json', $entry );
	return $id;
}

function myv_entries(): array {
	$out = [];
	foreach ( glob( myv_dir( 'entries' ) . '/e-*.json' ) ?: [] as $file ) {
		$e = myv_read( $file );
		if ( $e !== null ) {
			$out[] = $e;
		}
	}
	usort( $out, function ( $a, $b ) {
		return strcmp( $b['id'], $a['id'] );
	} );
	return $out;
}

// ---------- staff review ----------

function myv_staff_ok(): bool {
	$key = (string)myv_config()['staff_key'];
	if ( $key === '' ) {
		return true;
	}
	$given = (string)( $_SERVER['HTTP_X_STAFF_KEY'] ?? '' );
	return $given !== '' && hash_equals( $key, $given );
}

function myv_clean_review( array $r ): array {
	$ideas = [];
	foreach ( array_slice( is_array( $r['ideas'] ?? null ) ? $r['ideas'] : [], 0, 60, true ) as $k => $g ) {
		$k = preg_replace( '/[^A-Za-z0-9_-]/', '', (string)$k );
		if ( $k === '' || !is_array( $g ) ) {
			continue;
		}
		$item = [ 'label' => [], 'summary' => null, 'confirmed' => !empty( $g['confirmed'] ) ];
		foreach ( MYV_LANGS as $l ) {
			$item['label'][$l] = myv_str( $g['label'][$l] ?? '', 120 );
			if ( is_array( $g['summary'] ?? null ) ) {
				$item['summary'][$l] = myv_str( $g['summary'][$l] ?? '', 400 );
			}
		}
		$ideas[$k] = $item;
	}
	$assign = [];
	foreach ( array_slice( is_array( $r['assign'] ?? null ) ? $r['assign'] : [], 0, 2000, true ) as $id => $a ) {
		$id = preg_replace( '/[^A-Za-z0-9_-]/', '', (string)$id );
		if ( $id === '' || !is_array( $a ) ) {
			continue;
		}
		$keys = array_values( array_filter( array_map( 'strval', array_slice( (array)( $a['ideas'] ?? [] ), 0, 10 ) ), function ( $k ) use ( $ideas ) {
			return isset( $ideas[$k] );
		} ) );
		$q = [];
		foreach ( (array)( $a['quotes'] ?? [] ) as $k => $qq ) {
			if ( in_array( (string)$k, $keys, true ) && is_array( $qq ) ) {
				foreach ( MYV_LANGS as $l ) {
					$q[(string)$k][$l] = myv_str( $qq[$l] ?? '', 400 );
				}
			}
		}
		$assign[$id] = [ 'ideas' => $keys, 'quotes' => $q ?: null ];
	}
	$log = [];
	foreach ( array_slice( is_array( $r['review'] ?? null ) ? $r['review'] : [], -500 ) as $x ) {
		if ( !is_array( $x ) ) {
			continue;
		}
		$item = [];
		foreach ( [ 'a', 'at', 'who', 'from', 'to', 'label' ] as $k ) {
			if ( isset( $x[$k] ) ) {
				$item[$k] = myv_str( (string)$x[$k], 160 );
			}
		}
		$log[] = $item;
	}
	return [ 'ideas' => $ideas, 'assign' => $assign, 'review' => $log, 'updated' => gmdate( 'c' ) ];
}

// ---------- model ----------

/**
 * Asks an OpenAI-compatible endpoint for drafts of the writer's text in the target
 * languages, plus words it is unsure about. Never drafts Javanese.
 *
 * @return array [ 'drafts' => [ lang => [title, ask, text] ], 'flags' => [...] ]
 */
function myv_draft( string $orig, string $variety, array $fields, array $targets ): array {
	$cfg = myv_config();
	$targets = array_values( array_intersect( [ 'id', 'en' ], $targets ) );
	$targets = array_values( array_diff( $targets, [ $orig ] ) );
	if ( !$targets ) {
		myv_fail( 'nothing-to-draft' );
	}
	$from = $orig === 'jv' ? $cfg['language_name'] : MYV_LANG_NAMES[$orig];
	$names = implode( ' and ', array_map( function ( $l ) {
		return MYV_LANG_NAMES[$l];
	}, $targets ) );
	$shape = [];
	foreach ( MYV_FIELDS as $f ) {
		foreach ( $targets as $l ) {
			$shape[$f][$l] = '';
		}
	}
	$flagShape = [ 'word' => '', 'note' => '', 'options' => [] ];
	foreach ( $targets as $l ) {
		$flagShape['used_' . $l] = '';
	}
	$flagShape['options'][] = array_merge( array_fill_keys( $targets, '' ), [ 'note' => '' ] );
	$system = "You help young people in Indonesia take part in a community wiki. They write in $from"
		. ( $variety !== '' ? " ($variety)" : '' ) . ". Translate their writing into $names.\n"
		. "Rules:\n"
		. "- Translate faithfully. Keep their meaning, tone and examples. Do not summarise, add ideas, correct opinions or make it more formal than it is.\n"
		. "- Keep names of places, schools and people as written.\n"
		. "- If a word is dialect, slang, or could mean more than one thing, list it in \"flags\" with a short note and up to three possible meanings, the one you used first.\n"
		. "- If a field is empty, return empty strings for it.\n"
		. "- Reply with only one JSON object in this shape, no other text:\n"
		. json_encode( $shape + [ 'flags' => [ $flagShape ] ], JSON_UNESCAPED_UNICODE );
	if ( $orig === 'jv' && !empty( $cfg['glossary'] ) ) {
		$system .= "\nCommunity glossary ($from => Indonesian):";
		foreach ( $cfg['glossary'] as $word => $meaning ) {
			$system .= "\n- $word => $meaning";
		}
	}
	$user = "Title:\n" . $fields['title'] . "\n\nMain ask (one sentence):\n" . $fields['ask'] . "\n\nFull response:\n" . $fields['text'];
	$messages = [ [ 'role' => 'system', 'content' => $system ], [ 'role' => 'user', 'content' => $user ] ];

	for ( $try = 0; $try < 2; $try++ ) {
		$content = myv_chat( $messages );
		$parsed = myv_parse_json( $content );
		if ( $parsed !== null ) {
			return myv_normalise( $parsed, $fields, $targets );
		}
		$messages[] = [ 'role' => 'assistant', 'content' => $content ];
		$messages[] = [ 'role' => 'user', 'content' => 'Reply again with only the JSON object, nothing else.' ];
	}
	myv_fail( 'model-bad-reply', 502 );
	return [];
}

function myv_chat( array $messages ): string {
	$cfg = myv_config();
	$ch = curl_init( $cfg['endpoint'] . '/chat/completions' );
	$headers = [ 'Content-Type: application/json' ];
	if ( $cfg['api_key'] !== '' ) {
		$headers[] = 'Authorization: Bearer ' . $cfg['api_key'];
	}
	curl_setopt_array( $ch, [
		CURLOPT_POST => true,
		CURLOPT_POSTFIELDS => json_encode( [ 'model' => $cfg['model'], 'messages' => $messages, 'temperature' => 0.2 ], JSON_UNESCAPED_UNICODE ),
		CURLOPT_HTTPHEADER => $headers,
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_TIMEOUT => max( 5, $cfg['timeout'] ),
		CURLOPT_CONNECTTIMEOUT => 10,
	] );
	$body = curl_exec( $ch );
	$code = (int)curl_getinfo( $ch, CURLINFO_HTTP_CODE );
	$err = curl_error( $ch );
	curl_close( $ch );
	if ( $body === false || $code < 200 || $code >= 300 ) {
		// Keep the endpoint's reply out of the browser; put it in the PHP error log instead.
		error_log( 'Multilingual Youth Voice: model call failed: HTTP ' . $code . ' ' . $err . ' ' . substr( (string)$body, 0, 300 ) );
		myv_fail( $code === 429 ? 'busy' : 'model-unreachable', 502 );
	}
	$data = json_decode( (string)$body, true );
	$content = $data['choices'][0]['message']['content'] ?? null;
	if ( !is_string( $content ) ) {
		myv_fail( 'model-bad-reply', 502 );
	}
	return $content;
}

/** Pulls the JSON object out of a reply, allowing for code fences and <think> blocks. */
function myv_parse_json( string $content ): ?array {
	$content = (string)preg_replace( '/<think>.*?<\/think>/s', '', $content );
	$start = strpos( $content, '{' );
	$end = strrpos( $content, '}' );
	if ( $start === false || $end === false || $end < $start ) {
		return null;
	}
	$json = json_decode( substr( $content, $start, $end - $start + 1 ), true );
	return is_array( $json ) ? $json : null;
}

function myv_normalise( array $p, array $fields, array $targets ): array {
	$drafts = [];
	foreach ( $targets as $l ) {
		foreach ( MYV_FIELDS as $f ) {
			$drafts[$l][$f] = $fields[$f] === '' ? '' : myv_str( $p[$f][$l] ?? '', MYV_LIMITS[$f] * 2 );
		}
	}
	$flags = [];
	foreach ( array_slice( is_array( $p['flags'] ?? null ) ? $p['flags'] : [], 0, 8 ) as $f ) {
		if ( !is_array( $f ) || myv_str( $f['word'] ?? '', 60 ) === '' ) {
			continue;
		}
		$item = [ 'word' => myv_str( $f['word'], 60 ), 'note' => myv_str( $f['note'] ?? '', 300 ), 'used' => [], 'options' => [] ];
		foreach ( $targets as $l ) {
			$item['used'][$l] = myv_str( $f['used_' . $l] ?? '', 120 );
		}
		foreach ( array_slice( is_array( $f['options'] ?? null ) ? $f['options'] : [], 0, 3 ) as $o ) {
			if ( !is_array( $o ) ) {
				continue;
			}
			$opt = [ 'note' => myv_str( $o['note'] ?? '', 200 ) ];
			foreach ( $targets as $l ) {
				$opt[$l] = myv_str( $o[$l] ?? '', 120 );
			}
			$item['options'][] = $opt;
		}
		$flags[] = $item;
	}
	return [ 'drafts' => $drafts, 'flags' => $flags ];
}
