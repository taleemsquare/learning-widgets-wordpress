<?php
/**
 * Widget registry: which widgets exist and which attributes each accepts.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Definitions of every attribute a widget can take, with how to validate it.
 *
 * @return array<string,array> Attribute name => definition.
 */
function tslw_get_attribute_definitions() {
	return array(
		'accent'     => array( 'type' => 'hex' ),
		'theme'      => array(
			'type'   => 'enum',
			'values' => array( 'light', 'dark' ),
		),
		'topic'      => array( 'type' => 'slug' ),
		'topics'     => array( 'type' => 'slug_list' ),
		'grade'      => array(
			'type' => 'int',
			'min'  => 0,
			'max'  => 12,
		),
		'count'      => array(
			'type' => 'int',
			'min'  => 1,
			'max'  => 100,
		),
		'difficulty' => array(
			'type' => 'int',
			'min'  => 1,
			'max'  => 3,
		),
		'seed'       => array( 'type' => 'seed' ),
		'mode'       => array(
			'type'   => 'enum',
			'values' => array( 'practice', 'game' ),
		),
		'heading'    => array( 'type' => 'text' ),
		'passage'    => array( 'type' => 'slug' ),
		'variant'    => array(
			'type'   => 'enum',
			'values' => array( 'en-US', 'en-GB' ),
		),
		'activity'   => array( 'type' => 'slug_list' ),
		'subject'    => array(
			'type'   => 'enum',
			'values' => array( 'math', 'english' ),
		),
		'set'        => array(
			'type'   => 'enum',
			'values' => array( 'fractions', 'multiplication', 'synonyms', 'antonyms' ),
		),
		'pairs'      => array(
			'type' => 'int',
			'min'  => 3,
			'max'  => 10,
		),
		'system'     => array(
			'type'   => 'enum',
			'values' => array( 'us', 'england', 'canada', 'australia', 'ib' ),
		),
		'currency'   => array( 'type' => 'currency' ),
		'tables'     => array( 'type' => 'num_list' ),
		'size'       => array(
			'type' => 'int',
			'min'  => 5,
			'max'  => 20,
		),
		'op'         => array(
			'type'   => 'enum',
			'values' => array( '+', '-', '×', '÷', 'simplify' ),
		),
		'a'          => array( 'type' => 'fraction' ),
		'b'          => array( 'type' => 'fraction' ),
	);
}

/**
 * The 17 widgets. Key is the "type" used in the shortcode and the block.
 *
 * @return array<string,array> Type => details (tag, label, description, subject, attributes).
 */
function tslw_get_widgets() {
	$common  = array( 'accent', 'theme' );
	$quiz    = array_merge( $common, array( 'count', 'difficulty', 'seed', 'mode', 'heading' ) );
	$english = array_merge( $quiz, array( 'variant' ) );

	return array(
		'fraction-calculator'     => array(
			'tag'         => 'ts-fraction-calculator',
			'label'       => __( 'Fraction calculator', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Add, subtract, multiply, divide and simplify fractions with steps.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'a', 'op', 'b' ) ),
		),
		'percentage-calculator'   => array(
			'tag'         => 'ts-percentage-calculator',
			'label'       => __( 'Percentage calculator', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Percent of a number, what percent, and percent change, with working.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'mode' ) ),
		),
		'multiplication-table'    => array(
			'tag'         => 'ts-multiplication-table',
			'label'       => __( 'Multiplication table', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Interactive, accessible times-table grid.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'size' ) ),
		),
		'multiplication-practice' => array(
			'tag'         => 'ts-multiplication-practice',
			'label'       => __( 'Times tables practice', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Practice chosen tables with strategy hints. Progress stays on the visitor\'s device.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'tables', 'count' ) ),
		),
		'math-practice'           => array(
			'tag'         => 'ts-math-practice',
			'label'       => __( 'Math practice', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Practice any of 70+ K-12 topics with worked solutions.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $quiz, array( 'topic', 'topics', 'grade' ) ),
		),
		'algebra-practice'        => array(
			'tag'         => 'ts-algebra-practice',
			'label'       => __( 'Algebra practice', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Equations, inequalities, expanding and factoring.', 'taleemsquare-learning-widgets' ),
			'attributes'  => $quiz,
		),
		'daily-challenge'         => array(
			'tag'         => 'ts-daily-challenge',
			'label'       => __( 'Daily math challenge', 'taleemsquare-learning-widgets' ),
			'description' => __( 'One new question a day for a chosen grade.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'grade', 'difficulty', 'heading' ) ),
		),
		'reading-quiz'            => array(
			'tag'         => 'ts-reading-quiz',
			'label'       => __( 'Reading comprehension', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Original passages with comprehension questions and explanations.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $english, array( 'passage', 'grade' ) ),
		),
		'grammar-quiz'            => array(
			'tag'         => 'ts-grammar-quiz',
			'label'       => __( 'Grammar quiz', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Grammar, punctuation and parts of speech.', 'taleemsquare-learning-widgets' ),
			'attributes'  => $english,
		),
		'vocabulary-practice'     => array(
			'tag'         => 'ts-vocabulary-practice',
			'label'       => __( 'Vocabulary practice', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Synonyms and antonyms by grade band.', 'taleemsquare-learning-widgets' ),
			'attributes'  => $english,
		),
		'english-practice'        => array(
			'tag'         => 'ts-english-practice',
			'label'       => __( 'English practice', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Phonics, spelling, grammar or vocabulary, American or British spelling.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $english, array( 'activity' ) ),
		),
		'worksheet-generator'     => array(
			'tag'         => 'ts-worksheet-generator',
			'label'       => __( 'Worksheet generator', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Printable math worksheets and PDFs with answer keys.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'topic' ) ),
		),
		'readiness-checker'       => array(
			'tag'         => 'ts-readiness-checker',
			'label'       => __( 'Grade readiness check (skills check)', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Short skills check with a parent-friendly summary.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'grade', 'subject' ) ),
		),
		'study-planner'           => array(
			'tag'         => 'ts-study-planner',
			'label'       => __( 'Study and homeschool planner', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Week-by-week plan with CSV and calendar export.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'system', 'grade' ) ),
		),
		'match-game'              => array(
			'tag'         => 'ts-match-game',
			'label'       => __( 'Matching game', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Match fractions, times-table facts, synonyms or opposites.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'set', 'pairs' ) ),
		),
		'support-checker'         => array(
			'tag'         => 'ts-support-checker',
			'label'       => __( 'Support checker for parents', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Balanced guidance on whether extra help is needed.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'subject' ) ),
		),
		'tutoring-cost'           => array(
			'tag'         => 'ts-tutoring-cost',
			'label'       => __( 'Tutoring cost calculator', 'taleemsquare-learning-widgets' ),
			'description' => __( 'Cost and budget planner using your own quoted prices.', 'taleemsquare-learning-widgets' ),
			'attributes'  => array_merge( $common, array( 'currency' ) ),
		),
	);
}

/**
 * The definition of one attribute for one widget type. A few names mean something different
 * for one widget: "mode" on the percentage calculator is the calculation, and "grade" on the
 * study planner is a school-system grade code such as G4 or Y5.
 *
 * @param string $name Attribute name.
 * @param string $type Widget type.
 * @return array|null Definition, or null if unknown.
 */
function tslw_get_attribute_definition( $name, $type ) {
	if ( 'percentage-calculator' === $type && 'mode' === $name ) {
		return array(
			'type'   => 'enum',
			'values' => array( 'of', 'what', 'change' ),
		);
	}
	if ( 'study-planner' === $type && 'grade' === $name ) {
		return array( 'type' => 'grade_code' );
	}
	$defs = tslw_get_attribute_definitions();
	return isset( $defs[ $name ] ) ? $defs[ $name ] : null;
}

/**
 * Validates one attribute value. Returns the clean value, or an empty string when it is not valid.
 *
 * @param string $name  Attribute name (as in the shortcode).
 * @param mixed  $value Raw value.
 * @param string $type  Widget type.
 * @return string Clean value or ''.
 */
function tslw_sanitize_widget_attribute( $name, $value, $type ) {
	if ( ! is_scalar( $value ) ) {
		return '';
	}
	$value = trim( sanitize_text_field( (string) $value ), " \t\n\r\0\x0B\f" );
	if ( '' === $value ) {
		return '';
	}

	$def = tslw_get_attribute_definition( $name, $type );
	if ( null === $def ) {
		return '';
	}

	switch ( $def['type'] ) {
		case 'hex':
			return preg_match( '/^#([0-9a-f]{3}|[0-9a-f]{6})$/i', $value ) ? $value : '';
		case 'enum':
			return in_array( $value, $def['values'], true ) ? $value : '';
		case 'int':
			if ( ! preg_match( '/^[0-9]{1,3}$/', $value ) ) {
				return '';
			}
			$number = (int) $value;
			return ( $number >= $def['min'] && $number <= $def['max'] ) ? (string) $number : '';
		case 'slug':
			return preg_match( '/^[a-z0-9-]{1,60}$/', $value ) ? $value : '';
		case 'slug_list':
			return preg_match( '/^[a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,11}$/', str_replace( ' ', '', $value ) ) ? str_replace( ' ', '', $value ) : '';
		case 'seed':
			return preg_match( '/^[A-Za-z0-9_-]{1,40}$/', $value ) ? $value : '';
		case 'grade_code':
			return preg_match( '/^[A-Za-z0-9-]{1,10}$/', $value ) ? $value : '';
		case 'num_list':
			return preg_match( '/^[0-9]{1,2}(,[0-9]{1,2}){0,11}$/', str_replace( ' ', '', $value ) ) ? str_replace( ' ', '', $value ) : '';
		case 'fraction':
			return preg_match( '/^-?[0-9]{1,6}( [0-9]{1,6}\/[0-9]{1,6}|\/[0-9]{1,6})?$/', $value ) ? $value : '';
		case 'currency':
			return function_exists( 'mb_substr' ) ? mb_substr( $value, 0, 3 ) : substr( $value, 0, 3 );
		case 'text':
		default:
			return function_exists( 'mb_substr' ) ? mb_substr( $value, 0, 80 ) : substr( $value, 0, 80 );
	}
}

/**
 * The reference ID lists (topics, passages, activities, curricula).
 *
 * @return array
 */
function tslw_get_reference_ids() {
	static $ids = null;
	if ( null === $ids ) {
		$ids = include TSLW_PATH . 'includes/data-ids.php';
	}
	return $ids;
}
