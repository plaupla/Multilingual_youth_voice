<?php

namespace MediaWiki\Extension\MultilingualYouthVoice;

/**
 * Lets the extension run on MediaWiki 1.39 to 1.47.
 * Newer MediaWiki versions moved some classes into namespaces; older ones only have the global names.
 */
class Compat {
	public static function register(): void {
		$pairs = [
			'MediaWiki\\Api\\ApiBase' => 'ApiBase',
			'MediaWiki\\Api\\ApiMain' => 'ApiMain',
		];
		foreach ( $pairs as $new => $old ) {
			if ( !class_exists( $new ) && class_exists( $old ) ) {
				class_alias( $old, $new );
			}
		}
	}
}
