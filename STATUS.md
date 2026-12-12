# Math & Reading Widgets by TaleemSquare: STATUS (12 Dec 2026)

Slug `taleemsquare-learning-widgets`, version 1.0.0. NOT submitted, nothing published.

## Ready
- `taleemsquare-learning-widgets.zip` (294 KB, no dev files; built from `plugin/taleemsquare-learning-widgets/`)
- `store/assets/`: banner-772x250.png, banner-1544x500.png, icon-128x128.png, icon-256x256.png, screenshot-1..7.png
  (captions match readme.txt). Banner uses the TaleemSquare logo (logo-256 source, so the 1544 banner logo is slightly soft).
- `store/SUBMISSION-TEXT.md`: short description, reviewer notes, tags.
- Dev only (not in zip): `dev/` (PHPCS ruleset, sync-assets.sh that copies the widgets build and adds licence banners),
  `tools/` (Playground CLI, WordPress 7.2 source, Plugin Check, Playwright e2e/screenshot scripts), `store/` sources.

## What it does
- One shortcode `[tslw_widget type="..."]` for all 17 widgets, plus block "Math & Reading Widget" (block.json, hand-written
  editor.js, no build step, server-side render, widget picker + per-widget controls). Settings page (Settings > Math &
  Reading Widgets): default accent/theme, opt-in credit link, opt-in parent assessment link, widget guide with all IDs.
- Attributes: accent, theme, topic(s), grade, count, difficulty, seed, mode, heading, passage, variant (en-US/en-GB),
  activity, subject, set, pairs, system, tables, size, currency, a/op/b. Each widget accepts only its own; values are
  validated against an allow-list; invalid values are silently dropped.
- Widget JS is a `<script type="module">` (wp_enqueue_script_module) enqueued only while a widget renders. Plain pages load nothing.
- The widgets' built-in credit is always forced off (`attribution="off"`). Credit link (once per page) and the parent link
  (after a Grade readiness check finishes; math -> /free-math-assessment, English -> /online-reading-tutoring, both verified
  paths) are OFF by default and use utm_source=wordpress_plugin&utm_medium=referral&utm_campaign=opensource_widgets.
- Uninstall deletes option `tslw_settings` (multisite aware); verified.

## Decisions to know about
1. Shortcode is `[tslw_widget]`, not `[tsl_widget]`: wp.org requires a prefix longer than 3 characters. If you want
   `tsl_widget` as an extra alias add `add_shortcode( 'tsl_widget', 'tslw_shortcode' );` (reviewer may question it).
2. Tested up to: 7.2 (latest tag at github.com/WordPress/WordPress on 12 Dec 2026; api.wordpress.org is blocked here, so
   the slug could NOT be checked against the plugins API). Check the slug is free when you submit.
3. readme `Contributors: taleemsquare` is a placeholder. Use your real wordpress.org username (case sensitive).
4. Source link in readme/plugin header is https://github.com/taleemsquare/k12-learning-tools. That repo must be PUBLIC,
   with packages/widgets and the packages it bundles, before submitting (guideline 4: human-readable source must be available).
5. The block editor shows a placeholder card, not a live widget (widgets are front-end web components). Documented in FAQ.
6. localStorage: only Times tables practice stores progress on the device (documented under Privacy in readme).
7. Reading passages/question wording are CC BY 4.0; stated in readme.txt and licenses.txt (CC BY 4.0 content is allowed in GPL plugins).
8. License header: bundles carry MIT/third-party banners (`/*! ... */`); full texts in licenses.txt (pdf-lib, pako (MIT AND Zlib), upng, standard-fonts).

## Test results
- PHP lint (php 8.3): all 10 PHP files OK.
- PHPCS 3.x + WordPress-Coding-Standards (WordPress, WordPress-Extra, WordPress-Docs, PHPCompatibilityWP 7.4+, i18n text domain,
  PrefixAllGlobals tslw/TSLW): 0 errors, 0 warnings (`php dev/cs/PHP_CodeSniffer/bin/phpcs --standard=dev/.phpcs.xml.dist`).
  (WPCS was installed from GitHub clones because packagist is blocked in this sandbox.)
- WordPress Playground CLI (WordPress 7.2, PHP 8.3, SQLite), the UNZIPPED release zip mounted: Playwright (Chrome) 53/53 passed
  (`tools/e2e.mjs`): all 17 shortcodes render a working shadow-DOM widget with no built-in credit; fraction calculator gives
  11/12 for 3/4+1/6; math practice shows a worked answer; 4 blocks render on the block page with attributes applied; zero console
  errors/warnings on front-end pages; only requests to the local host (no external requests); a plain page loads no plugin
  assets; invalid values (count=999, script in topic) are dropped, unknown type renders nothing for visitors and a hint for editors;
  settings page loads, has nonce, saves, defaults are off; credit link appears exactly once; parent link hidden until the skills
  check completes then shows the one correct link with no personal data; block registered in the editor, picker and per-widget
  controls work, block serialises as a dynamic block.
  Only console noise seen: WordPress core's own admin-bar Gravatar and block-editor welcome GIF (blocked by the sandbox network), not the plugin.
- Plugin Check (official plugin, current GitHub main, run in the Playground site through Tools > Plugin Check, ALL categories
  General/Plugin Repo/Security/Performance/Accessibility, Errors and Warnings): "Checks complete. No errors found." Raw output in `tools/pc.final.out`.
  Earlier runs correctly flagged only "readme.txt does not exist" before I added it (proves the checker was active).
  Not covered: Plugin Check's online checks (e.g. contributor username lookup) because wordpress.org is unreachable here.

## Submit (you do this)
1. Make https://github.com/taleemsquare/k12-learning-tools public (source link), set real `Contributors:` in readme.txt, re-zip
   (`cd plugin && zip -qr ../taleemsquare-learning-widgets.zip taleemsquare-learning-widgets`).
2. Log in at https://wordpress.org/plugins/developers/add/ with the wordpress.org account (2FA on), upload
   taleemsquare-learning-widgets.zip, paste text from `store/SUBMISSION-TEXT.md`. Confirm the slug is free. Use an email you can read.
3. Review typically takes days to weeks; reply to review emails from the same address. Fix and re-upload the zip when asked.
4. After approval you get SVN: `svn co https://plugins.svn.wordpress.org/taleemsquare-learning-widgets svn`
   - copy plugin files into `svn/trunk/` (the contents of the plugin folder, not the folder itself)
   - copy `store/assets/*` into `svn/assets/` (banners, icons, screenshots)
   - `svn cp trunk tags/1.0.0`
   - `svn add --force trunk assets tags && svn ci -m "Release 1.0.0" --username <wp.org user>`
   - Stable tag in trunk/readme.txt must stay `1.0.0`. For each future release bump Version (header + constant), Stable tag and changelog.
5. After it is live, set the plugin's Support/Reviews monitoring and keep `Tested up to` current each WordPress release.
