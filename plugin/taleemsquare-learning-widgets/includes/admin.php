<?php
/**
 * Settings page and the widget guide.
 *
 * @package taleemsquare-learning-widgets
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Adds a link to the settings page on the Plugins screen.
 *
 * @param array $links Existing links.
 * @return array
 */
function tslw_action_links( $links ) {
	$url = admin_url( 'options-general.php?page=tslw-settings' );
	array_unshift( $links, '<a href="' . esc_url( $url ) . '">' . esc_html__( 'Settings', 'taleemsquare-learning-widgets' ) . '</a>' );
	return $links;
}

/**
 * Adds Settings > Math & Reading Widgets.
 *
 * @return void
 */
function tslw_add_settings_page() {
	add_options_page(
		__( 'Math & Reading Widgets', 'taleemsquare-learning-widgets' ),
		__( 'Math & Reading Widgets', 'taleemsquare-learning-widgets' ),
		'manage_options',
		'tslw-settings',
		'tslw_render_settings_page'
	);
}

/**
 * Prints the settings page.
 *
 * @return void
 */
function tslw_render_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$settings = tslw_get_settings();
	$widgets  = tslw_get_widgets();
	$ids      = tslw_get_reference_ids();
	?>
	<div class="wrap">
		<h1><?php echo esc_html( get_admin_page_title() ); ?></h1>

		<form method="post" action="options.php">
			<?php settings_fields( 'tslw_settings_group' ); ?>
			<h2><?php esc_html_e( 'Defaults', 'taleemsquare-learning-widgets' ); ?></h2>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row"><label for="tslw_accent"><?php esc_html_e( 'Accent colour', 'taleemsquare-learning-widgets' ); ?></label></th>
					<td>
						<input type="text" id="tslw_accent" name="tslw_settings[accent]" value="<?php echo esc_attr( $settings['accent'] ); ?>" class="regular-text" placeholder="#2563eb" pattern="#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})" />
						<p class="description"><?php esc_html_e( 'A hex colour such as #0f766e. Leave empty for the built-in blue. A widget can override it with its own accent setting.', 'taleemsquare-learning-widgets' ); ?></p>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="tslw_theme"><?php esc_html_e( 'Theme', 'taleemsquare-learning-widgets' ); ?></label></th>
					<td>
						<select id="tslw_theme" name="tslw_settings[theme]">
							<option value="light" <?php selected( $settings['theme'], 'light' ); ?>><?php esc_html_e( 'Light', 'taleemsquare-learning-widgets' ); ?></option>
							<option value="dark" <?php selected( $settings['theme'], 'dark' ); ?>><?php esc_html_e( 'Dark', 'taleemsquare-learning-widgets' ); ?></option>
						</select>
					</td>
				</tr>
			</table>

			<h2><?php esc_html_e( 'Optional links to TaleemSquare (both are off by default)', 'taleemsquare-learning-widgets' ); ?></h2>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row"><?php esc_html_e( 'Credit link', 'taleemsquare-learning-widgets' ); ?></th>
					<td>
						<label for="tslw_show_credit">
							<input type="checkbox" id="tslw_show_credit" name="tslw_settings[show_credit]" value="1" <?php checked( 1, (int) $settings['show_credit'] ); ?> />
							<?php esc_html_e( 'Show a small "Learning tools by TaleemSquare" link under the first widget on a page', 'taleemsquare-learning-widgets' ); ?>
						</label>
						<p class="description"><?php esc_html_e( 'A plain link to taleemsquare.com. It is not required for the plugin to work. Nothing is sent anywhere unless a visitor clicks it.', 'taleemsquare-learning-widgets' ); ?></p>
					</td>
				</tr>
				<tr>
					<th scope="row"><?php esc_html_e( 'Parent link', 'taleemsquare-learning-widgets' ); ?></th>
					<td>
						<label for="tslw_show_assessment">
							<input type="checkbox" id="tslw_show_assessment" name="tslw_settings[show_assessment]" value="1" <?php checked( 1, (int) $settings['show_assessment'] ); ?> />
							<?php esc_html_e( 'Show parents a link to book a free assessment with a TaleemSquare teacher under skills-check results', 'taleemsquare-learning-widgets' ); ?>
						</label>
						<p class="description"><?php esc_html_e( 'Only appears after someone finishes a Grade readiness check. It is a plain, labelled link. It carries no information about the child, no name, grade, answers or score. TaleemSquare is an online tutoring business, so turn this on only if you are happy to point parents to it.', 'taleemsquare-learning-widgets' ); ?></p>
					</td>
				</tr>
			</table>
			<?php submit_button(); ?>
		</form>

		<hr />
		<h2><?php esc_html_e( 'How to add a widget', 'taleemsquare-learning-widgets' ); ?></h2>
		<p><?php esc_html_e( 'In the block editor, add the "Math & Reading Widget" block and pick a widget in the block settings. Or type a shortcode anywhere shortcodes work:', 'taleemsquare-learning-widgets' ); ?></p>
		<p><code>[tslw_widget type="fraction-calculator"]</code></p>
		<p><code>[tslw_widget type="math-practice" topic="add-unlike-fractions" count="10" grade="5" accent="#0f766e"]</code></p>
		<p><code>[tslw_widget type="reading-quiz" passage="the-bridge-team" variant="en-GB" theme="dark"]</code></p>
		<p><?php esc_html_e( 'Widget files load only on pages that contain a widget. The widgets make no network requests and nothing is tracked.', 'taleemsquare-learning-widgets' ); ?></p>

		<h2><?php esc_html_e( 'The 17 widgets', 'taleemsquare-learning-widgets' ); ?></h2>
		<table class="widefat striped">
			<thead>
				<tr>
					<th scope="col"><?php esc_html_e( 'type', 'taleemsquare-learning-widgets' ); ?></th>
					<th scope="col"><?php esc_html_e( 'What it does', 'taleemsquare-learning-widgets' ); ?></th>
					<th scope="col"><?php esc_html_e( 'Attributes', 'taleemsquare-learning-widgets' ); ?></th>
				</tr>
			</thead>
			<tbody>
				<?php foreach ( $widgets as $type => $widget ) : ?>
					<tr>
						<td><code><?php echo esc_html( $type ); ?></code></td>
						<td><strong><?php echo esc_html( $widget['label'] ); ?></strong><br /><?php echo esc_html( $widget['description'] ); ?></td>
						<td><code><?php echo esc_html( implode( ', ', $widget['attributes'] ) ); ?></code></td>
					</tr>
				<?php endforeach; ?>
			</tbody>
		</table>
		<p class="description"><?php esc_html_e( 'Values: theme is light or dark; variant is en-US or en-GB; mode is practice or game (percentage calculator: of, what or change); difficulty is 1 to 3; grade is 0 to 12 (study planner: a code such as G4 or Y5); seed makes everyone get the same questions.', 'taleemsquare-learning-widgets' ); ?></p>

		<h2><?php esc_html_e( 'IDs you can use', 'taleemsquare-learning-widgets' ); ?></h2>
		<details>
			<summary><?php esc_html_e( 'Math topics (topic, topics)', 'taleemsquare-learning-widgets' ); ?></summary>
			<ul>
				<?php foreach ( $ids['topics'] as $topic ) : ?>
					<li><code><?php echo esc_html( $topic['id'] ); ?></code> - <?php echo esc_html( $topic['title'] ); ?></li>
				<?php endforeach; ?>
			</ul>
		</details>
		<details>
			<summary><?php esc_html_e( 'Reading passages (passage)', 'taleemsquare-learning-widgets' ); ?></summary>
			<ul>
				<?php foreach ( $ids['passages'] as $passage_id => $passage_title ) : ?>
					<li><code><?php echo esc_html( $passage_id ); ?></code> - <?php echo esc_html( $passage_title ); ?></li>
				<?php endforeach; ?>
			</ul>
		</details>
		<details>
			<summary><?php esc_html_e( 'English activities (activity)', 'taleemsquare-learning-widgets' ); ?></summary>
			<ul>
				<?php foreach ( $ids['activities'] as $activity_id => $activity_title ) : ?>
					<li><code><?php echo esc_html( $activity_id ); ?></code> - <?php echo esc_html( $activity_title ); ?></li>
				<?php endforeach; ?>
			</ul>
		</details>
		<details>
			<summary><?php esc_html_e( 'School systems (system, for the study planner)', 'taleemsquare-learning-widgets' ); ?></summary>
			<ul>
				<?php foreach ( $ids['systems'] as $system_id => $system_name ) : ?>
					<li><code><?php echo esc_html( $system_id ); ?></code> - <?php echo esc_html( $system_name ); ?></li>
				<?php endforeach; ?>
			</ul>
		</details>

		<h2><?php esc_html_e( 'Privacy', 'taleemsquare-learning-widgets' ); ?></h2>
		<p><?php esc_html_e( 'This plugin sets no cookies, loads nothing from other websites and sends no data anywhere. Answers stay in the visitor\'s browser. The only thing stored is the Times tables practice progress, in that visitor\'s own browser storage, with a button to clear it.', 'taleemsquare-learning-widgets' ); ?></p>
	</div>
	<?php
}
