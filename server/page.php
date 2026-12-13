<?php
/**
 * Serves the prototype page with the server switched on, so drafts come from the
 * model and entries are saved here instead of only in the browser.
 */
$html = (string)file_get_contents( dirname( __DIR__ ) . '/index.html' );
$html = str_replace( '<script src="data.js"', '<script>window.MYV_API = "server/api.php";</script>' . "\n" . '<script src="data.js"', $html );
header( 'Content-Type: text/html; charset=utf-8' );
echo $html;
