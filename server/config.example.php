<?php
/**
 * Settings for the standalone server. Copy this file to config.php and edit it.
 * Every setting can also come from an environment variable (in brackets).
 * config.php is ignored by git so your API key never ends up in the repository.
 */
return [
	// OpenAI-compatible endpoint, ending before /chat/completions. Leave empty to run
	// without a model: the built-in examples still get drafts, your own text does not.
	// SEA-LION API: https://api.sea-lion.ai/v1   Ollama on this computer: http://localhost:11434/v1
	'endpoint' => '',                       // (MYV_ENDPOINT)
	'api_key' => '',                        // (MYV_API_KEY) leave empty for Ollama
	'model' => 'aisingapore/Gemma-SEA-LION-v4-27B-IT', // (MYV_MODEL)
	'timeout' => 60,                        // seconds to wait for the model (MYV_TIMEOUT)

	// Name of the local language the wikithon is in, used in the model prompt.
	'language_name' => 'Javanese',          // (MYV_LANGUAGE_NAME)
	// Words the community has agreed on, local word => Indonesian meaning.
	'glossary' => [
		// 'inyong' => 'saya',
	],

	// Staff review: if set, saving group changes needs this key. Leave empty on your own computer.
	'staff_key' => '',                      // (MYV_STAFF_KEY)

	// Where entries are saved as JSON files. Must be writable by PHP.
	// Put it outside the web folder on a public server.
	'data_dir' => __DIR__ . '/data',        // (MYV_DATA_DIR)

	// How many drafts and saves one visitor can make per hour.
	'drafts_per_hour' => 30,
	'saves_per_hour' => 30,
];
