<?php

namespace MediaWiki\Extension\MultilingualYouthVoice;

/**
 * Loads the badge styles everywhere and the Multilingual Youth Voice script on Page Forms edit pages.
 * The script itself checks for the entry form's fields and does nothing on other forms.
 */
class Hooks {
	/**
	 * @param \OutputPage $out
	 * @param \Skin $skin
	 */
	public function onBeforePageDisplay( $out, $skin ): void {
		// Small style module for the translation status badges on entry pages.
		$out->addModuleStyles( 'ext.youthVoice.badges' );
		$title = $out->getTitle();
		$isFormEdit = $title && $title->isSpecial( 'FormEdit' );
		$action = $out->getRequest()->getVal( 'action' );
		if ( $isFormEdit || $action === 'formedit' ) {
			$out->addModules( 'ext.youthVoice' );
		}
	}
}
