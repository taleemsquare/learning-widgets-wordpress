=== Math & Reading Widgets by TaleemSquare ===
Contributors: taleemsquare
Tags: math, education, quiz, homeschool, calculator
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

17 free math and reading widgets for posts and pages: calculators, times tables, quizzes, worksheets and a skills check. No tracking.

== Description ==

Add working learning tools to any post or page with a block or a shortcode. Made for teachers, schools, homeschool families and parent bloggers.

The widgets run entirely in the visitor's browser. They need no account, no API key and no external service. Nothing is tracked, no cookies are set and no data is sent anywhere.

**The 17 widgets**

* Fraction calculator: add, subtract, multiply, divide and simplify, with steps
* Percentage calculator: percent of a number, what percent, and percent change
* Multiplication table: an interactive, keyboard-friendly grid
* Times tables practice: chosen tables, strategy hints, progress kept on the visitor's own device
* Math practice: more than 70 K-12 topics with worked solutions
* Algebra practice: equations, inequalities, expanding and factoring
* Daily math challenge: one new question a day for a chosen grade
* Reading comprehension: original passages with questions and explanations
* Grammar quiz, Vocabulary practice and English practice (phonics, spelling, grammar, synonyms and antonyms), in American or British spelling
* Worksheet generator: printable math worksheets and PDFs with answer keys
* Grade readiness check: a short skills check with a parent-friendly summary
* Study and homeschool planner: a week-by-week plan with CSV and calendar export, for US, England, Canada, Australia and IB year levels
* Matching game: fractions, times-table facts, synonyms or opposites
* Support checker for parents: balanced guidance on whether extra help is needed
* Tutoring cost calculator: a budget planner that uses your own quoted prices

**How it works**

* A block called "Math & Reading Widget" with a widget picker and settings in the block sidebar. No build step is needed.
* One shortcode for every widget, for example `[tslw_widget type="fraction-calculator"]`.
* Settings page (Settings > Math & Reading Widgets) for a default accent colour and light or dark theme.
* The widget files load only on pages that contain a widget.
* Accessible by design: labelled form fields, visible focus, keyboard use, reduced-motion support.
* Styles are isolated with Shadow DOM, so your theme's CSS does not break the widgets.

**Optional links to TaleemSquare (both are off by default)**

TaleemSquare is an online tutoring school and the author of this plugin. The plugin never adds a link to TaleemSquare unless you turn one on in the settings:

* "Show a small 'Learning tools by TaleemSquare' link" adds one small link under the first widget on a page.
* "Show parents a link to book a free assessment with a TaleemSquare teacher under skills-check results" shows a labelled link after someone finishes a Grade readiness check. It carries nothing about the child.

**Shortcode examples**

* `[tslw_widget type="math-practice" topic="add-unlike-fractions" grade="5" count="10"]`
* `[tslw_widget type="reading-quiz" passage="the-bridge-team" variant="en-GB"]`
* `[tslw_widget type="english-practice" activity="spelling" variant="en-GB" count="8" theme="dark"]`
* `[tslw_widget type="multiplication-practice" tables="6,7,8" count="30" accent="#0f766e"]`
* `[tslw_widget type="match-game" set="synonyms" pairs="8"]`
* `[tslw_widget type="study-planner" system="england" grade="Y5"]`

**Shortcode attributes**

`type` is required. The others depend on the widget; unknown or invalid values are ignored.

* `accent`: hex colour, for example `#0f766e`
* `theme`: `light` or `dark`
* `topic`, `topics`: math topic ID, or a comma separated list (math practice; worksheet generator takes `topic`)
* `grade`: 0 to 12, where 0 is kindergarten (reading quiz: 0 to 8). In the study planner it is a code such as `G4` or `Y5`
* `count`: number of questions (1 to 50 for quizzes)
* `difficulty`: 1 to 3
* `seed`: any short text; everyone with the same seed gets the same questions
* `mode`: `practice` or `game` (percentage calculator: `of`, `what` or `change`)
* `passage`: reading passage ID
* `variant`: `en-US` or `en-GB`
* `activity`: English activity ID or a comma separated list
* `subject`: `math` or `english` (readiness checker, support checker)
* `set`, `pairs`: matching game set (`fractions`, `multiplication`, `synonyms`, `antonyms`) and number of pairs (3 to 10)
* `system`: `us`, `england`, `canada`, `australia` or `ib` (study planner)
* `tables`, `count`, `size`: times tables and the table size
* `currency`: currency symbol for the tutoring cost calculator
* `a`, `op`, `b`: the starting values for the fraction calculator
* `heading`: a custom title for the quiz widgets

The full list of widget types, attributes, topic IDs and passage IDs is on the plugin's settings page.

== External services ==

This plugin does not use any external service. It makes no requests to other websites, loads no scripts, styles, fonts or images from other sites, and has no update checker.

The only outbound links are the two optional ones described above. They are plain links that visitors can click. They are off by default, and nothing is sent unless a visitor clicks one. They point to https://taleemsquare.com, whose privacy policy is at https://taleemsquare.com/privacy-policy

== Privacy ==

* No cookies, no analytics, no tracking pixels and no accounts.
* Answers, scores and quiz results stay in the visitor's browser and are never sent anywhere.
* Times tables practice keeps its progress in the visitor's own browser storage (localStorage), with a button to clear it.
* The skills check and the worksheet generator can create a file for the visitor to download. The file is made in the browser.
* The plugin stores one option in your database (its settings). It is removed when you delete the plugin.

== Third-party code, source and licences ==

* The plugin code is licensed GPLv2 or later.
* The widgets in `assets/js/` are a production build (minified JavaScript) of the open source package @taleemsquare/widgets and the TaleemSquare math, English, curriculum, assessment and report packages. They are MIT licensed, which is compatible with the GPL.
* Human-readable source code and build instructions: https://github.com/taleemsquare/k12-learning-tools (see `packages/widgets`). To rebuild: install pnpm, run `pnpm install` and `pnpm -r --filter "./packages/*" run build`, then copy `packages/widgets/dist/cdn/` into `assets/js/`.
* The PDF feature (loaded only when a visitor downloads a PDF) uses pdf-lib, pako, @pdf-lib/upng and @pdf-lib/standard-fonts, all MIT licensed (pako also zlib). Their licence texts are in `licenses.txt`.
* The reading passages, questions, word lists, curriculum map and question wording are licensed under Creative Commons Attribution 4.0 International (CC BY 4.0), copyright TaleemSquare. Credit: "Content by TaleemSquare, CC BY 4.0". See `licenses.txt`.

== Installation ==

1. In your WordPress admin, go to Plugins > Add New and search for "Math & Reading Widgets by TaleemSquare", or upload the plugin folder to `/wp-content/plugins/`.
2. Activate the plugin.
3. Edit a post or page, add the "Math & Reading Widget" block, and choose a widget in the block settings. Or type a shortcode such as `[tslw_widget type="fraction-calculator"]`.
4. Optional: open Settings > Math & Reading Widgets to set a default accent colour and theme.

== Frequently Asked Questions ==

= Does this plugin track my visitors or send data anywhere? =

No. There are no cookies, no analytics and no requests to other websites. Everything runs in the visitor's browser.

= Does it add links or credits to my site? =

Not unless you turn them on. Both TaleemSquare links are off by default and are labelled clearly when on.

= Why does the block editor show a placeholder instead of the widget? =

The widgets are web components that load on the front end. Use Preview or view the page to see and try them. The block settings in the sidebar control what appears.

= How do I make everyone get the same questions? =

Add a `seed`, for example `seed="week-12"`. Everyone with that seed gets the same questions in the same order.

= Can I use British spelling? =

Yes. Add `variant="en-GB"` to the reading quiz, grammar quiz, vocabulary practice or English practice.

= Where are the topic and passage IDs? =

On Settings > Math & Reading Widgets, under "IDs you can use".

= Can I change the colours? =

Yes. Set a default accent colour and theme in the settings, or use `accent="#0f766e"` and `theme="dark"` on a single widget. Developers can also set CSS custom properties such as `--ts-accent` on the widget element.

= Does the plugin work with page builders and classic themes? =

Anything that outputs shortcodes works. Put `[tslw_widget type="..."]` in a shortcode or text element. If a builder blocks the script, check that it does not strip the widget's script module.

= Are the answers checked for accuracy? =

The math answers are produced by an exact-fraction engine and checked by automated tests in the open source repository. The reading passages are original and have worked explanations.

== Screenshots ==

1. Fraction calculator with step-by-step working, on a post
2. Math practice quiz with a worked solution
3. Reading comprehension with a passage and questions
4. Times tables practice in the dark theme
5. Grade readiness check results
6. The block in the editor, with the widget picker in the sidebar
7. The settings page, with both TaleemSquare links off by default

== Changelog ==

= 1.0.0 =
* First release: 17 widgets, block, shortcode and settings page.

== Upgrade Notice ==

= 1.0.0 =
First release.
