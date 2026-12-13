<?php

namespace MediaWiki\Extension\MultilingualYouthVoice;

/**
 * Canned drafts so the whole flow can be tried without a model key.
 * Turn on with $wgMultilingualYouthVoiceEndpoint = 'demo'; in LocalSettings.php.
 * The sample answer is illustrative Banyumasan, written for testing only.
 */
class DemoDrafts {
	public const SAMPLE_TITLE = 'Bocah Banyumas aja nganti mandeg sekolah';
	public const SAMPLE_ASK = 'Pemerintah desa kudu nyediakna beasiswa lan angkutan sekolah sing gratis.';
	public const SAMPLE_TEXT = 'Nang desaku akeh bocah sing ora nerusna sekolah merga kudu ngewangi wong tuwane nang sawah utawa merantau. SMA-ne adoh banget, ongkos angkote larang. Nyong usul ana angkutan sekolah gratis, beasiswa, lan kakak-kakak sing wis kuliah gelem dadi mentor ben bocah-bocah pada semangat. Aja nganti suarane bocah dianggep ora penting.';

	public static function make( array $fields ): array {
		$isSample = trim( $fields['text'] ?? '' ) === self::SAMPLE_TEXT;
		if ( $isSample ) {
			return [
				'drafts' => [
					'title' => [
						'id' => 'Anak Banyumas jangan sampai putus sekolah',
						'en' => 'Children in Banyumas must not drop out of school',
					],
					'ask' => [
						'id' => 'Pemerintah desa harus menyediakan beasiswa dan angkutan sekolah gratis.',
						'en' => 'The village government should provide scholarships and free school transport.',
					],
					'text' => [
						'id' => 'Di desaku banyak anak yang tidak melanjutkan sekolah karena harus membantu orang tuanya di sawah atau merantau. SMA-nya jauh sekali, ongkos angkotnya mahal. Saya mengusulkan ada angkutan sekolah gratis, beasiswa, dan kakak-kakak yang sudah kuliah mau menjadi mentor supaya anak-anak semua bersemangat. Jangan sampai suara anak dianggap tidak penting.',
						'en' => 'In my village many children do not continue school because they have to help their parents in the rice fields or move away for work. The high school is very far and the minibus fare is expensive. I suggest free school transport, scholarships, and older students who are already at university volunteering as mentors so that all the children stay motivated. Children\'s voices must not be treated as unimportant.',
					],
				],
				'flags' => [
					[
						'word' => 'pada',
						'used_id' => 'semua',
						'used_en' => 'all',
						'options' => [
							[ 'id' => 'semua', 'en' => 'all', 'note' => 'Banyumasan plural marker: "everyone"' ],
							[ 'id' => 'sama-sama', 'en' => 'together', 'note' => 'they get motivated together' ],
						],
					],
					[
						'word' => 'merantau',
						'used_id' => 'merantau',
						'used_en' => 'move away for work',
						'options' => [
							[ 'id' => 'merantau', 'en' => 'move away for work', 'note' => 'to a city or abroad' ],
							[ 'id' => 'bekerja ke kota', 'en' => 'go to work in the city', 'note' => '' ],
						],
					],
				],
			];
		}
		$out = [];
		foreach ( [ 'title', 'ask', 'text' ] as $k ) {
			$v = trim( $fields[$k] ?? '' );
			$out[$k] = [
				'id' => $v === '' ? '' : '[Draf demo, belum ada model] ' . $v,
				'en' => $v === '' ? '' : '[Demo draft, no model connected] ' . $v,
			];
		}
		return [ 'drafts' => $out, 'flags' => [] ];
	}
}
