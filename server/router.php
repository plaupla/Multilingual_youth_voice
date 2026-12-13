<?php
/**
 * Router for PHP's built-in web server, for trying it on your own computer:
 *   php -S localhost:8000 server/router.php
 * Then open http://localhost:8000
 */
$path = rawurldecode( (string)parse_url( $_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH ) );
if ( $path === '/' || $path === '/index.html' || $path === '/index.php' ) {
	require __DIR__ . '/page.php';
	return true;
}
if ( $path === '/server/api.php' ) {
	require __DIR__ . '/api.php';
	return true;
}
// Only the page's own files are public: never the data folder, settings or other code.
if ( preg_match( '#^/(app\.js|data\.js|style\.css)$#', $path ) ) {
	return false;
}
http_response_code( 404 );
echo 'Not found';
return true;
