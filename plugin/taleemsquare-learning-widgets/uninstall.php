<?php
/**
 * Removes the plugin's settings when the plugin is deleted.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

if ( is_multisite() ) {
	$tslw_site_ids = get_sites(
		array(
			'fields' => 'ids',
			'number' => 0,
		)
	);
	foreach ( $tslw_site_ids as $tslw_site_id ) {
		switch_to_blog( $tslw_site_id );
		delete_option( 'tslw_settings' );
		restore_current_blog();
	}
} else {
	delete_option( 'tslw_settings' );
}
