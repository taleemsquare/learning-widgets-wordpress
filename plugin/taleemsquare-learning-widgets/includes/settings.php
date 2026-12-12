<?php
/**
 * Plugin settings: defaults, sanitising and registration.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Default settings. Both links are off by default.
 *
 * @return array
 */
function tslw_default_settings() {
	return array(
		'accent'          => '',
		'theme'           => 'light',
		'show_credit'     => 0,
		'show_assessment' => 0,
	);
}

/**
 * The saved settings merged with the defaults.
 *
 * @return array
 */
function tslw_get_settings() {
	$saved = get_option( 'tslw_settings', array() );
	if ( ! is_array( $saved ) ) {
		$saved = array();
	}
	return wp_parse_args( $saved, tslw_default_settings() );
}

/**
 * Sanitises the settings array before it is saved.
 *
 * @param mixed $input Raw submitted value.
 * @return array Clean settings.
 */
function tslw_sanitize_settings( $input ) {
	$input    = is_array( $input ) ? $input : array();
	$defaults = tslw_default_settings();
	$clean    = $defaults;

	if ( isset( $input['accent'] ) && is_scalar( $input['accent'] ) ) {
		$accent = trim( sanitize_text_field( (string) $input['accent'] ), " \t\n\r\0\x0B\f" );
		if ( preg_match( '/^#([0-9a-f]{3}|[0-9a-f]{6})$/i', $accent ) ) {
			$clean['accent'] = $accent;
		}
	}
	if ( isset( $input['theme'] ) && in_array( $input['theme'], array( 'light', 'dark' ), true ) ) {
		$clean['theme'] = $input['theme'];
	}
	$clean['show_credit']     = empty( $input['show_credit'] ) ? 0 : 1;
	$clean['show_assessment'] = empty( $input['show_assessment'] ) ? 0 : 1;

	return $clean;
}

/**
 * Registers the option with the Settings API (which handles the nonce and capability check).
 *
 * @return void
 */
function tslw_register_settings() {
	register_setting(
		'tslw_settings_group',
		'tslw_settings',
		array(
			'type'              => 'array',
			'sanitize_callback' => 'tslw_sanitize_settings',
			'default'           => tslw_default_settings(),
			'show_in_rest'      => false,
		)
	);
}
