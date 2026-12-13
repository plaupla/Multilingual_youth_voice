<?php
/**
 * Multilingual Youth Voice: standalone API.
 *
 * GET  api.php?action=state   saved entries, staff review and whether a model is connected
 * POST api.php?action=draft   {orig, variety, fields:{title,ask,text}, targets:[id,en]} -> drafts to check
 * POST api.php?action=save    {entry} -> saves one checked entry as a JSON file
 * POST api.php?action=review  {ideas, assign, review} -> saves the staff review (X-Staff-Key if set)
 *
 * Nothing the model writes is saved here: drafts go back to the writer, who checks them
 * and then saves the whole entry.
 */
require __DIR__ . '/lib.php';

$missing = myv_requirements();
if ( $missing ) {
	http_response_code( 500 );
	header( 'Content-Type: text/plain' );
	echo 'Missing PHP extensions: ' . implode( ', ', $missing );
	exit;
}

$action = (string)( $_GET['action'] ?? '' );
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$cfg = myv_config();

if ( $method === 'POST' ) {
	// Only accept JSON from this site, which also blocks simple cross-site form posts.
	if ( stripos( (string)( $_SERVER['CONTENT_TYPE'] ?? '' ), 'application/json' ) !== 0 ) {
		myv_fail( 'json-only', 415 );
	}
}

switch ( $action ) {
	case 'state':
		myv_reply( [
			'model' => $cfg['endpoint'] === '' ? null : $cfg['model'],
			'staffKeyRequired' => $cfg['staff_key'] !== '',
			'entries' => myv_entries(),
			'review' => myv_read( myv_dir() . '/review.json' ),
		] );
		break;

	case 'draft':
		if ( $method !== 'POST' ) {
			myv_fail( 'post-only', 405 );
		}
		if ( $cfg['endpoint'] === '' ) {
			myv_fail( 'no-model', 503 );
		}
		$b = myv_body();
		$orig = (string)( $b['orig'] ?? '' );
		if ( !in_array( $orig, MYV_LANGS, true ) ) {
			myv_fail( 'bad-language' );
		}
		$fields = [];
		foreach ( MYV_FIELDS as $f ) {
			$fields[$f] = myv_str( $b['fields'][$f] ?? '', MYV_LIMITS[$f] );
		}
		if ( $fields['title'] === '' && $fields['text'] === '' ) {
			myv_fail( 'nothing-to-draft' );
		}
		myv_rate_limit( 'draft', (int)$cfg['drafts_per_hour'] );
		myv_reply( myv_draft( $orig, myv_str( $b['variety'] ?? '', 60 ), $fields, (array)( $b['targets'] ?? [] ) ) );
		break;

	case 'save':
		if ( $method !== 'POST' ) {
			myv_fail( 'post-only', 405 );
		}
		$b = myv_body();
		$entry = myv_clean_entry( is_array( $b['entry'] ?? null ) ? $b['entry'] : [] );
		myv_rate_limit( 'save', (int)$cfg['saves_per_hour'] );
		myv_reply( [ 'id' => myv_save_entry( $entry ) ] );
		break;

	case 'review':
		if ( $method !== 'POST' ) {
			myv_fail( 'post-only', 405 );
		}
		if ( !myv_staff_ok() ) {
			myv_fail( 'staff-only', 403 );
		}
		$review = myv_clean_review( myv_body() );
		myv_write( myv_dir() . '/review.json', $review );
		myv_reply( [ 'ok' => true, 'updated' => $review['updated'] ] );
		break;

	default:
		myv_fail( 'unknown-action', 404 );
}
