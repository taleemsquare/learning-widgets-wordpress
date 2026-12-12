<?php
/**
 * Plugin Name:       Math & Reading Widgets by TaleemSquare
 * Plugin URI:        https://github.com/taleemsquare/k12-learning-tools
 * Description:       17 free math and reading widgets for posts and pages: calculators, times tables, practice quizzes, worksheets and a skills check. No tracking, no external requests.
 * Version:           1.0.0
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            TaleemSquare
 * Author URI:        https://taleemsquare.com/?utm_source=wordpress_plugin&utm_medium=referral&utm_campaign=opensource_widgets&utm_content=plugin_author
 * License:           GPL v2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       taleemsquare-learning-widgets
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'TSLW_VERSION', '1.0.0' );
define( 'TSLW_PATH', plugin_dir_path( __FILE__ ) );
define( 'TSLW_URL', plugin_dir_url( __FILE__ ) );

require_once TSLW_PATH . 'includes/registry.php';
require_once TSLW_PATH . 'includes/settings.php';
require_once TSLW_PATH . 'includes/render.php';
require_once TSLW_PATH . 'includes/block.php';
require_once TSLW_PATH . 'includes/admin.php';

add_action( 'init', 'tslw_register_shortcode' );
add_action( 'init', 'tslw_register_block' );
add_action( 'init', 'tslw_register_assets' );
add_action( 'admin_init', 'tslw_register_settings' );
add_action( 'admin_menu', 'tslw_add_settings_page' );
add_action( 'enqueue_block_editor_assets', 'tslw_editor_data' );
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'tslw_action_links' );
