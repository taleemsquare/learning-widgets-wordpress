<?php
/**
 * Server-side render for the Math & Reading Widget block.
 *
 * Variables provided by WordPress: $attributes, $content, $block.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$tslw_type = isset( $attributes['type'] ) ? $attributes['type'] : '';
$tslw_wrap = get_block_wrapper_attributes( array( 'class' => 'tslw-widget' ) );

echo wp_kses( tslw_build_widget_html( $tslw_type, $attributes, $tslw_wrap ), tslw_allowed_html() );
