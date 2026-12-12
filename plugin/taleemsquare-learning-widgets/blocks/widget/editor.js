/**
 * Editor script for the Math & Reading Widget block. Written by hand, no build step.
 * License: GPL-2.0-or-later
 */
( function ( blocks, element, components, blockEditor, i18n ) {
	'use strict';

	var el = element.createElement;
	var __ = i18n.__;
	var data = window.tslwBlockData || { widgets: [], lists: {} };

	var LABELS = {
		accent: __( 'Accent colour (for example #0f766e)', 'taleemsquare-learning-widgets' ),
		theme: __( 'Theme', 'taleemsquare-learning-widgets' ),
		topic: __( 'Topic', 'taleemsquare-learning-widgets' ),
		topics: __( 'Topics (comma separated IDs)', 'taleemsquare-learning-widgets' ),
		grade: __( 'Grade (0 is kindergarten)', 'taleemsquare-learning-widgets' ),
		count: __( 'Number of questions', 'taleemsquare-learning-widgets' ),
		difficulty: __( 'Difficulty (1 to 3)', 'taleemsquare-learning-widgets' ),
		seed: __( 'Seed (same questions for everyone)', 'taleemsquare-learning-widgets' ),
		mode: __( 'Mode', 'taleemsquare-learning-widgets' ),
		heading: __( 'Heading', 'taleemsquare-learning-widgets' ),
		passage: __( 'Reading passage', 'taleemsquare-learning-widgets' ),
		variant: __( 'Spelling', 'taleemsquare-learning-widgets' ),
		activity: __( 'Activity', 'taleemsquare-learning-widgets' ),
		subject: __( 'Subject', 'taleemsquare-learning-widgets' ),
		set: __( 'Game set', 'taleemsquare-learning-widgets' ),
		pairs: __( 'Number of pairs', 'taleemsquare-learning-widgets' ),
		system: __( 'School system', 'taleemsquare-learning-widgets' ),
		currency: __( 'Currency symbol', 'taleemsquare-learning-widgets' ),
		tables: __( 'Tables (for example 6,7,8)', 'taleemsquare-learning-widgets' ),
		size: __( 'Table size', 'taleemsquare-learning-widgets' ),
		op: __( 'Operation', 'taleemsquare-learning-widgets' ),
		a: __( 'First fraction (for example 3/4)', 'taleemsquare-learning-widgets' ),
		b: __( 'Second fraction (for example 1/6)', 'taleemsquare-learning-widgets' )
	};

	function findWidget( type ) {
		for ( var i = 0; i < data.widgets.length; i++ ) {
			if ( data.widgets[ i ].type === type ) {
				return data.widgets[ i ];
			}
		}
		return data.widgets[ 0 ];
	}

	function labelFor( control, type ) {
		if ( 'percentage-calculator' === type && 'mode' === control.name ) {
			return __( 'Calculation', 'taleemsquare-learning-widgets' );
		}
		if ( 'study-planner' === type && 'grade' === control.name ) {
			return __( 'Grade code (for example G4 or Y5)', 'taleemsquare-learning-widgets' );
		}
		return LABELS[ control.name ] || control.name;
	}

	function renderControl( control, props, type ) {
		var value = props.attributes[ control.name ] || '';
		var onChange = function ( next ) {
			var change = {};
			change[ control.name ] = next;
			props.setAttributes( change );
		};
		var base = {
			key: control.name,
			label: labelFor( control, type ),
			value: value,
			onChange: onChange
		};
		var anyOption = { value: '', label: __( 'Default', 'taleemsquare-learning-widgets' ) };

		if ( 'select' === control.kind ) {
			var opts = [ anyOption ].concat(
				control.values.map( function ( v ) {
					return { value: v, label: v };
				} )
			);
			return el( components.SelectControl, Object.assign( {}, base, { options: opts } ) );
		}
		if ( 'options' === control.kind ) {
			var list = ( data.lists[ control.list ] || [] ).slice();
			return el( components.SelectControl, Object.assign( {}, base, { options: [ anyOption ].concat( list ) } ) );
		}
		if ( 'number' === control.kind ) {
			return el(
				components.TextControl,
				Object.assign( {}, base, { type: 'number', min: control.min, max: control.max } )
			);
		}
		return el( components.TextControl, base );
	}

	blocks.registerBlockType( 'taleemsquare-learning-widgets/widget', {
		edit: function ( props ) {
			var widget = findWidget( props.attributes.type );
			var blockProps = blockEditor.useBlockProps( { className: 'tslw-editor-placeholder' } );

			var typeOptions = data.widgets.map( function ( w ) {
				return { value: w.type, label: w.label };
			} );

			var controls = widget.controls.map( function ( control ) {
				return renderControl( control, props, widget.type );
			} );

			return el(
				element.Fragment,
				null,
				el(
					blockEditor.InspectorControls,
					null,
					el(
						components.PanelBody,
						{ title: __( 'Widget', 'taleemsquare-learning-widgets' ), initialOpen: true },
						el( components.SelectControl, {
							label: __( 'Widget type', 'taleemsquare-learning-widgets' ),
							value: widget.type,
							options: typeOptions,
							onChange: function ( next ) {
								props.setAttributes( { type: next } );
							}
						} )
					),
					el(
						components.PanelBody,
						{ title: __( 'Settings', 'taleemsquare-learning-widgets' ), initialOpen: true },
						controls
					)
				),
				el(
					'div',
					blockProps,
					el(
						components.Placeholder,
						{
							icon: 'welcome-learn-more',
							label: widget.label,
							instructions: widget.description
						},
						el(
							'p',
							null,
							__( 'The working widget appears when you preview or view the page. Use the block settings on the right to change it.', 'taleemsquare-learning-widgets' )
						)
					)
				)
			);
		},
		save: function () {
			return null;
		}
	} );
} )( window.wp.blocks, window.wp.element, window.wp.components, window.wp.blockEditor, window.wp.i18n );
