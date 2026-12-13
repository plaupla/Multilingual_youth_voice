/**
 * Multilingual Youth Voice: adds a "draft Indonesian and English" panel to the
 * Respons Wikithon form (Page Forms). Does nothing on other forms.
 *
 * Expected form fields (any template name):
 *   [title_local] [main_ask_local] [response_local]   written by the young person
 *   [title_id] [main_ask_id] [response_id]            Indonesian
 *   [title_en] [main_ask_en] [response_en]            English
 *   [question] [status_id] [status_en] [draft_model]  hidden
 */
( function () {
	'use strict';

	var KEYS = { title: 'title', ask: 'main_ask', text: 'response' };

	function field( name ) {
		return $( '#pfForm [name$="[' + name + ']"]' ).first();
	}

	function hasForm() {
		return field( 'response_local' ).length && field( 'response_id' ).length;
	}

	function val( name ) {
		var $f = field( name );
		return $f.length ? String( $f.val() || '' ).trim() : '';
	}

	function setVal( name, value ) {
		var $f = field( name );
		if ( $f.length ) {
			$f.val( value ).trigger( 'change' );
		}
	}

	function langFields( lang ) {
		return [ KEYS.title + '_' + lang, KEYS.ask + '_' + lang, KEYS.text + '_' + lang ];
	}

	function joined( lang ) {
		return langFields( lang ).map( val ).join( '\n' );
	}

	function escapeRegExp( s ) {
		return s.replace( /[.*+?^${}()|[\]\\]/g, '\\$&' );
	}

	// Replace the first whole-word match of `from` with `to` in the given fields.
	function swapWord( lang, from, to ) {
		if ( !from || !to || from === to ) {
			return;
		}
		var re = new RegExp( '(^|[^\\p{L}])' + escapeRegExp( from ) + '(?=$|[^\\p{L}])', 'iu' );
		langFields( lang ).some( function ( name ) {
			var v = val( name );
			if ( re.test( v ) ) {
				setVal( name, v.replace( re, '$1' + to ) );
				return true;
			}
			return false;
		} );
	}

	// Page Forms passes the question page name in [question]; fetch its text for context.
	function loadQuestion() {
		var page = val( 'question' );
		if ( !page ) {
			return $.Deferred().resolve( '' ).promise();
		}
		return new mw.Api().get( {
			action: 'parse', page: page, prop: 'text', formatversion: 2,
			disablelimitreport: 1, disabletoc: 1, disableeditsection: 1
		} ).then( function ( d ) {
			var text = $( '<div>' ).html( d.parse.text ).text();
			return text.replace( /\s+/g, ' ' ).trim().slice( 0, 800 );
		}, function () {
			return page;
		} );
	}

	function init() {
		if ( !hasForm() ) {
			return;
		}
		var state = { drafts: null, model: '' };
		// What the boxes held when the form opened (for edits of an existing entry).
		var initial = { id: joined( 'id' ), en: joined( 'en' ) };

		var $panel = $( '#multilingual-youth-voice-panel' );
		if ( !$panel.length ) {
			$panel = $( '<div id="multilingual-youth-voice-panel">' );
			field( 'response_local' ).closest( 'tr, p, div' ).after( $panel );
		}
		$panel.addClass( 'ts-panel' ).empty();

		var $variety = $( '<select id="ts-variety">' ).append(
			[ 'banyumasan', 'ngoko', 'krama', 'other' ].map( function ( k ) {
				// eslint-disable-next-line mediawiki/msg-doc
				var label = mw.msg( 'youthvoice-variety-' + k );
				return $( '<option>' ).val( label ).text( label );
			} )
		);
		var $button = $( '<button type="button" class="ts-draft">' ).text( mw.msg( 'youthvoice-draft-button' ) );
		var $status = $( '<p class="ts-status" role="status" aria-live="polite">' );
		var $flags = $( '<div class="ts-flags">' );
		var $checkId = $( '<input type="checkbox" id="ts-check-id">' );
		var $checkEn = $( '<input type="checkbox" id="ts-check-en">' );
		var $checks = $( '<div class="ts-checks">' ).append(
			$( '<label>' ).append( $checkId, ' ', mw.msg( 'youthvoice-check-id' ) ),
			$( '<label>' ).append( $checkEn, ' ', mw.msg( 'youthvoice-check-en' ) )
		).hide();

		$panel.append(
			$( '<h3>' ).text( mw.msg( 'youthvoice-panel-title' ) ),
			$( '<p>' ).text( mw.msg( 'youthvoice-panel-intro' ) ),
			$( '<label for="ts-variety">' ).text( mw.msg( 'youthvoice-variety-label' ) + ' ' ),
			$variety, ' ', $button,
			$status, $flags, $checks,
			$( '<p class="ts-privacy">' ).text( mw.msg( 'youthvoice-privacy-note' ) )
		);

		function renderFlags( flags ) {
			$flags.empty();
			if ( !flags || !flags.length ) {
				return;
			}
			$flags.append( $( '<p>' ).text( mw.msg( 'youthvoice-flags-intro' ) ) );
			flags.forEach( function ( f ) {
				var current = { id: f.used_id, en: f.used_en };
				var $card = $( '<div class="ts-flag">' ).append( $( '<strong>' ).text( f.word ) );
				var $list = $( '<ul>' );
				f.options.forEach( function ( o ) {
					var $btn = $( '<button type="button">' ).text( mw.msg( 'youthvoice-flag-use' ) );
					var $li = $( '<li>' ).append(
						$( '<span>' ).text( o.id + ' / ' + o.en + ( o.note ? ' (' + o.note + ')' : '' ) ), ' ', $btn
					);
					if ( o.id === f.used_id ) {
						$li.addClass( 'ts-chosen' );
					}
					$btn.on( 'click', function () {
						swapWord( 'id', current.id, o.id );
						swapWord( 'en', current.en, o.en );
						current = { id: o.id, en: o.en };
						$list.children().removeClass( 'ts-chosen' );
						$li.addClass( 'ts-chosen' );
						$checkId.prop( 'checked', false );
						$checkEn.prop( 'checked', false );
					} );
					$list.append( $li );
				} );
				$flags.append( $card.append( $list ) );
			} );
		}

		$button.on( 'click', function () {
			var text = val( 'response_local' );
			if ( !text ) {
				$status.text( mw.msg( 'youthvoice-need-text' ) ).addClass( 'ts-error' );
				return;
			}
			var filled = langFields( 'id' ).concat( langFields( 'en' ) ).some( val );
			// eslint-disable-next-line no-alert
			if ( filled && !window.confirm( mw.msg( 'youthvoice-overwrite' ) ) ) {
				return;
			}
			$button.prop( 'disabled', true );
			$status.removeClass( 'ts-error' ).text( mw.msg( 'youthvoice-drafting' ) );

			loadQuestion().then( function ( question ) {
				return new mw.Api( { ajax: { timeout: 120000 } } ).postWithToken( 'csrf', {
					action: 'youthvoice-draft',
					text: text,
					title: val( 'title_local' ),
					ask: val( 'main_ask_local' ),
					variety: $variety.val(),
					question: question,
					formatversion: 2
				} );
			} ).then( function ( res ) {
				var r = res[ 'youthvoice-draft' ];
				Object.keys( KEYS ).forEach( function ( k ) {
					setVal( KEYS[ k ] + '_id', r.drafts[ k ].id );
					setVal( KEYS[ k ] + '_en', r.drafts[ k ].en );
				} );
				state.drafts = { id: joined( 'id' ), en: joined( 'en' ) };
				state.model = r.model;
				renderFlags( r.flags );
				$checkId.prop( 'checked', false );
				$checkEn.prop( 'checked', false );
				$checks.show();
				$status.text( mw.msg( 'youthvoice-drafted' ) );
			}, function ( code, data ) {
				var info = ( data && data.error && data.error.info ) || code;
				$status.addClass( 'ts-error' ).text( mw.msg( 'youthvoice-error', info ) );
			} ).always( function () {
				$button.prop( 'disabled', false );
			} );
		} );

		// Record how each translation was made, and ask for the Indonesian check.
		$( '#pfForm' ).on( 'submit', function ( e ) {
			if ( !state.drafts ) {
				// No AI drafts this time. Keep the old status unless the person changed
				// that language; text they typed themselves counts as written by them.
				if ( joined( 'id' ) !== initial.id || !val( 'status_id' ) ) {
					setVal( 'status_id', val( 'response_id' ) ? 'author' : '' );
				}
				if ( joined( 'en' ) !== initial.en || !val( 'status_en' ) ) {
					setVal( 'status_en', val( 'response_en' ) ? 'author' : '' );
				}
				return;
			}
			if ( !$checkId.prop( 'checked' ) ) {
				e.preventDefault();
				e.stopImmediatePropagation();
				$status.addClass( 'ts-error' ).text( mw.msg( 'youthvoice-need-check' ) );
				$checkId.trigger( 'focus' );
				// Page Forms marks the form as submitted to stop double clicks;
				// undo that so the person can save after ticking the box.
				setTimeout( function () {
					$( '#pfForm' ).data( 'submitted', false );
					$( '.editButtons > .oo-ui-buttonElement' )
						.removeClass( 'oo-ui-widget-disabled' ).addClass( 'oo-ui-widget-enabled' );
				}, 0 );
				return false;
			}
			setVal( 'status_id', joined( 'id' ) === state.drafts.id ? 'checked' : 'edited' );
			if ( !$checkEn.prop( 'checked' ) ) {
				setVal( 'status_en', 'unchecked' );
			} else {
				setVal( 'status_en', joined( 'en' ) === state.drafts.en ? 'checked' : 'edited' );
			}
			setVal( 'draft_model', state.model );
		} );
	}

	$( init );
}() );
