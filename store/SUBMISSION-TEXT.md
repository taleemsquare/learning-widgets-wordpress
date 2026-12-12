# wordpress.org submission text (copy and paste)

Plugin name: Math & Reading Widgets by TaleemSquare
Slug: taleemsquare-learning-widgets
Version: 1.0.0

## Short description (<=150 characters, also the readme.txt line)
17 free math and reading widgets for posts and pages: calculators, times tables, quizzes, worksheets and a skills check. No tracking.

## Description for the submission form / reviewer
Math & Reading Widgets by TaleemSquare adds 17 free learning widgets (fraction and percentage calculators,
times tables, math and English practice quizzes, reading comprehension, a worksheet generator, a grade
readiness check, a study planner, a matching game and two parent tools) to posts and pages through one block
and one shortcode, [tslw_widget type="..."]. It is for teachers, schools, homeschool families and parent
bloggers.

Review notes:
* All JavaScript and CSS is bundled in the plugin. Nothing is loaded from a CDN or any other site, and the plugin
  makes no external requests, has no update checker, sets no cookies and has no analytics.
* Credits and links to TaleemSquare (the author's tutoring business) are opt-in and OFF by default: (1) a small
  "Learning tools by TaleemSquare" link, and (2) a labelled parent link shown only after a skills check finishes.
  The widgets' own built-in credit is always switched off by the plugin. The links carry no information about a
  child or visitor (only utm_source=wordpress_plugin campaign tags). No service is contacted unless a visitor
  clicks a link.
* The scripts load only on pages that contain a widget (script module enqueued while the block/shortcode renders).
* The widget JavaScript in assets/js/ is a production (minified) build of the MIT-licensed open source packages at
  https://github.com/taleemsquare/k12-learning-tools (packages/widgets and its dependencies). Source and build
  steps are linked in readme.txt. Third-party licences (pdf-lib, pako, @pdf-lib/upng, @pdf-lib/standard-fonts, all
  MIT) are in licenses.txt. Reading passages and question wording are CC BY 4.0 (noted in readme.txt and
  licenses.txt).
* Prefix: tslw_ / TSLW_ / tslw- for everything (functions, option, shortcode, block CSS classes, handles).
* Security: capability check (manage_options) via Settings API with nonce; every shortcode/block attribute is
  validated against a per-widget allow-list; output is escaped and passed through wp_kses with an explicit allow-list.
* Plugin Check (all categories) reports no errors or warnings; PHPCS WordPress-Extra/Docs clean.
* Uninstall removes the plugin's single option (multisite aware).

## Tags (max 5)
math, education, quiz, homeschool, calculator

## Listing assets (store/assets, upload to SVN /assets)
banner-772x250.png, banner-1544x500.png, icon-128x128.png, icon-256x256.png, screenshot-1.png ... screenshot-7.png
(captions are in readme.txt under == Screenshots ==)
