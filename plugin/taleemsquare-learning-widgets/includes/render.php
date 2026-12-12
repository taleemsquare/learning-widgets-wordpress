<?php
/**
 * Front-end output: the shortcode, the shared renderer and the asset registration.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Builds a taleemsquare.com link with the plugin's campaign tags. Nothing about a visitor is ever added.
 *
 * @param string $path    Verified site path, e.g. '/free-math-assessment'.
 * @param string $content Value for utm_content (lowercase, underscores).
 * @return string URL.
 */
function tslw_campaign_url( $path, $content ) {
	return add_query_arg(
		array(
			'utm_source'   => 'wordpress_plugin',
			'utm_medium'   => 'referral',
			'utm_campaign' => 'opensource_widgets',
			'utm_content'  => $content,
		),
		'https://taleemsquare.com' . $path
	);
}

/**
 * Registers (does not load) the front-end script modules and stylesheet.
 *
 * @return void
 */
function tslw_register_assets() {
	wp_register_script_module( 'tslw-widgets', TSLW_URL . 'assets/js/taleemsquare-widgets.js', array(), TSLW_VERSION );
	wp_register_script_module( 'tslw-frontend', TSLW_URL . 'assets/js/tslw-frontend.js', array(), TSLW_VERSION );
	wp_register_style( 'tslw-frontend', TSLW_URL . 'assets/css/tslw-frontend.css', array(), TSLW_VERSION );
}

/**
 * Loads the widget bundle. Only called while a widget is being rendered, so pages without a widget load nothing.
 *
 * @param bool $with_frontend Also load the small script that reveals the parent link after a skills check.
 * @return void
 */
function tslw_enqueue_assets( $with_frontend = false ) {
	wp_enqueue_script_module( 'tslw-widgets' );
	wp_enqueue_style( 'tslw-frontend' );
	if ( $with_frontend ) {
		wp_enqueue_script_module( 'tslw-frontend' );
	}
}

/**
 * The HTML that wp_kses() is allowed to keep in widget output.
 *
 * @return array
 */
function tslw_allowed_html() {
	$allowed = array(
		'div'  => array(
			'class'          => true,
			'id'             => true,
			'style'          => true,
			'data-tslw-type' => true,
		),
		'p'    => array(
			'class'  => true,
			'hidden' => true,
		),
		'span' => array( 'class' => true ),
		'a'    => array(
			'href'              => true,
			'rel'               => true,
			'target'            => true,
			'class'             => true,
			'data-tslw-subject' => true,
			'hidden'            => true,
		),
	);

	$names = array_keys( tslw_get_attribute_definitions() );
	$attrs = array(
		'class' => true,
		'id'    => true,
	);
	foreach ( $names as $name ) {
		$attrs[ $name ] = true;
	}
	$attrs['attribution'] = true;

	foreach ( tslw_get_widgets() as $widget ) {
		$allowed[ $widget['tag'] ] = $attrs;
	}
	return $allowed;
}

/**
 * Builds the HTML for one widget. The result must be passed through wp_kses( ..., tslw_allowed_html() ) before output.
 *
 * @param string $type          Widget type, e.g. 'fraction-calculator'.
 * @param array  $raw           Raw attributes from the shortcode or block.
 * @param string $wrapper_attrs Already-escaped attributes for the wrapper element.
 * @return string HTML (empty when the type is unknown and the visitor cannot edit posts).
 */
function tslw_build_widget_html( $type, $raw, $wrapper_attrs = '' ) {
	static $credit_shown = false;

	$type    = is_string( $type ) ? sanitize_key( $type ) : '';
	$widgets = tslw_get_widgets();

	if ( ! isset( $widgets[ $type ] ) ) {
		if ( current_user_can( 'edit_posts' ) ) {
			return '<p class="tslw-error">' . esc_html__( 'Math & Reading Widgets: unknown widget type. Check the "type" value in the shortcode or block.', 'taleemsquare-learning-widgets' ) . '</p>';
		}
		return '';
	}

	$widget   = $widgets[ $type ];
	$settings = tslw_get_settings();
	$raw      = is_array( $raw ) ? $raw : array();
	$pairs    = array();

	foreach ( $widget['attributes'] as $name ) {
		$value = isset( $raw[ $name ] ) ? tslw_sanitize_widget_attribute( $name, $raw[ $name ], $type ) : '';
		if ( '' === $value ) {
			if ( 'accent' === $name && '' !== $settings['accent'] ) {
				$value = $settings['accent'];
			} elseif ( 'theme' === $name && 'dark' === $settings['theme'] ) {
				$value = 'dark';
			}
		}
		if ( '' !== $value ) {
			$pairs[ $name ] = $value;
		}
	}
	// The widgets print their own TaleemSquare credit unless told not to. Credits are opt-in here and are
	// rendered by this plugin instead, so the built-in one is always switched off.
	$pairs['attribution'] = 'off';

	$attr_html = '';
	foreach ( $pairs as $name => $value ) {
		$attr_html .= ' ' . $name . '="' . esc_attr( $value ) . '"';
	}

	$is_checker = ( 'readiness-checker' === $type );
	$show_cta   = $is_checker && ! empty( $settings['show_assessment'] );

	tslw_enqueue_assets( $show_cta );

	if ( '' === $wrapper_attrs ) {
		$wrapper_attrs = 'class="tslw-widget"';
	}

	$html = '<div ' . $wrapper_attrs . ' data-tslw-type="' . esc_attr( $type ) . '">';
	// The text inside the element is only visible until the widget starts (or if JavaScript is off).
	$html .= '<' . $widget['tag'] . $attr_html . '><span class="tslw-fallback">' . esc_html__( 'This learning tool needs JavaScript to run.', 'taleemsquare-learning-widgets' ) . '</span></' . $widget['tag'] . '>';

	if ( $show_cta ) {
		$html .= '<p class="tslw-cta" hidden>';
		$html .= '<span>' . esc_html__( 'For parents: want a teacher to look at these results? You can book a free 45-minute assessment with a TaleemSquare teacher. No payment details are needed to book.', 'taleemsquare-learning-widgets' ) . '</span> ';
		$html .= '<a data-tslw-subject="math" href="' . esc_url( tslw_campaign_url( '/free-math-assessment', 'skills_check_math' ) ) . '" target="_blank" rel="nofollow noopener" hidden>' . esc_html__( 'Book a free math assessment', 'taleemsquare-learning-widgets' ) . '</a>';
		$html .= '<a data-tslw-subject="english" href="' . esc_url( tslw_campaign_url( '/online-reading-tutoring', 'skills_check_english' ) ) . '" target="_blank" rel="nofollow noopener" hidden>' . esc_html__( 'Book a free reading assessment', 'taleemsquare-learning-widgets' ) . '</a>';
		$html .= '</p>';
	}

	if ( ! empty( $settings['show_credit'] ) && ! $credit_shown ) {
		$credit_shown = true;
		$html        .= '<p class="tslw-credit"><a href="' . esc_url( tslw_campaign_url( '/', 'widget_credit' ) ) . '" target="_blank" rel="nofollow noopener">' . esc_html__( 'Learning tools by TaleemSquare', 'taleemsquare-learning-widgets' ) . '</a></p>';
	}

	$html .= '</div>';
	return $html;
}

/**
 * Shortcode handler: [tslw_widget type="fraction-calculator" ...].
 *
 * @param array|string $atts Shortcode attributes.
 * @return string HTML.
 */
function tslw_shortcode( $atts ) {
	$atts = is_array( $atts ) ? $atts : array();
	$type = isset( $atts['type'] ) ? $atts['type'] : '';
	unset( $atts['type'] );
	return wp_kses( tslw_build_widget_html( $type, $atts ), tslw_allowed_html() );
}

/**
 * Registers the shortcode.
 *
 * @return void
 */
function tslw_register_shortcode() {
	add_shortcode( 'tslw_widget', 'tslw_shortcode' );
}
