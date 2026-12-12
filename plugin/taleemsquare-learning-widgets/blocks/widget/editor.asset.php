<?php
/**
 * Dependencies and version of the block editor script.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

return array(
	'dependencies' => array( 'wp-blocks', 'wp-element', 'wp-components', 'wp-block-editor', 'wp-i18n' ),
	'version'      => '1.0.0',
);
