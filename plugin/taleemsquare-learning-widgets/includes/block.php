<?php
/**
 * The "Math & Reading Widget" block.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registers the block from blocks/widget/block.json (rendered on the server by blocks/widget/render.php).
 *
 * @return void
 */
function tslw_register_block() {
	register_block_type( TSLW_PATH . 'blocks/widget' );
}

/**
 * Gives the editor script the widget list and the choices for each setting.
 *
 * @return void
 */
function tslw_editor_data() {
	$handle = generate_block_asset_handle( 'taleemsquare-learning-widgets/widget', 'editorScript' );
	if ( ! wp_script_is( $handle, 'registered' ) ) {
		return;
	}

	$ids = tslw_get_reference_ids();

	$topics = array();
	foreach ( $ids['topics'] as $topic ) {
		$topics[] = array(
			'value' => $topic['id'],
			/* translators: 1: topic name, 2: grade range such as 3-5 (0 means kindergarten). */
			'label' => sprintf( __( '%1$s (grades %2$s)', 'taleemsquare-learning-widgets' ), $topic['title'], $topic['grades'] ),
		);
	}
	$passages = array();
	foreach ( $ids['passages'] as $id => $title ) {
		$passages[] = array(
			'value' => $id,
			'label' => $title,
		);
	}
	$activities = array();
	foreach ( $ids['activities'] as $id => $title ) {
		$activities[] = array(
			'value' => $id,
			'label' => $title,
		);
	}

	$widgets = array();
	foreach ( tslw_get_widgets() as $type => $widget ) {
		$controls = array();
		foreach ( $widget['attributes'] as $name ) {
			$def = tslw_get_attribute_definition( $name, $type );
			if ( null === $def ) {
				continue;
			}
			$control = array( 'name' => $name );
			if ( 'enum' === $def['type'] ) {
				$control['kind']   = 'select';
				$control['values'] = $def['values'];
			} elseif ( 'int' === $def['type'] ) {
				$control['kind'] = 'number';
				$control['min']  = $def['min'];
				$control['max']  = $def['max'];
			} else {
				$control['kind'] = 'text';
			}
			if ( 'topic' === $name ) {
				$control['kind'] = 'options';
				$control['list'] = 'topics';
			} elseif ( 'passage' === $name ) {
				$control['kind'] = 'options';
				$control['list'] = 'passages';
			} elseif ( 'activity' === $name ) {
				$control['kind'] = 'options';
				$control['list'] = 'activities';
			}
			$controls[] = $control;
		}
		$widgets[] = array(
			'type'        => $type,
			'label'       => $widget['label'],
			'description' => $widget['description'],
			'controls'    => $controls,
		);
	}

	$data = array(
		'widgets' => $widgets,
		'lists'   => array(
			'topics'     => $topics,
			'passages'   => $passages,
			'activities' => $activities,
		),
	);

	wp_add_inline_script( $handle, 'window.tslwBlockData = ' . wp_json_encode( $data ) . ';', 'before' );
}
