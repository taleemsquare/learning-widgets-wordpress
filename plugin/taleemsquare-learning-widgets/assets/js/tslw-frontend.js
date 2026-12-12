/**
 * Front-end helper. When a skills check finishes, it reveals the parent link (only present when the
 * site owner turned that option on). It reads nothing about the child and sends nothing anywhere.
 * License: GPL-2.0-or-later
 */
document.addEventListener( 'ts-complete', function ( event ) {
	var detail = event.detail;
	if ( ! detail || ! detail.result || ! event.target || ! event.target.closest ) {
		return;
	}
	var wrapper = event.target.closest( '.tslw-widget' );
	if ( ! wrapper ) {
		return;
	}
	var cta = wrapper.querySelector( '.tslw-cta' );
	if ( ! cta ) {
		return;
	}
	var subject = 'english' === detail.result.subject ? 'english' : 'math';
	var links = cta.querySelectorAll( 'a[data-tslw-subject]' );
	for ( var i = 0; i < links.length; i++ ) {
		links[ i ].hidden = links[ i ].getAttribute( 'data-tslw-subject' ) !== subject;
	}
	cta.hidden = false;
} );
