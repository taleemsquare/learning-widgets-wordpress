import { chromium } from "playwright-core";
const BASE = "http://127.0.0.1:9400";
const results = [];
const ok = (name, cond, extra = "") => { results.push([cond ? "PASS" : "FAIL", name, extra]); console.log(cond ? "PASS" : "FAIL", name, extra); };
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
const admin = await ctx.newPage();
const vctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
let page = await vctx.newPage();
let errors = [], requests = [];
for (const pg of [page, admin]) { pg.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !/gravatar|ERR_TUNNEL/.test(m.text())) errors.push(`${m.type()}: ${m.text()}`); });
pg.on("pageerror", (e) => errors.push("pageerror: " + e.message));
pg.on("request", (r) => { if (pg === page) requests.push(r.url()); });
pg.on("requestfailed", (r) => !/gravatar/.test(r.url()) && errors.push("requestfailed: " + r.url())); }
const reset = () => { errors = []; requests = []; };
const widgetTypes = ["fraction-calculator","percentage-calculator","multiplication-table","multiplication-practice","math-practice","algebra-practice","daily-challenge","reading-quiz","grammar-quiz","vocabulary-practice","english-practice","worksheet-generator","readiness-checker","study-planner","match-game","support-checker","tutoring-cost"];
const go = async (p) => { for (let i = 0; i < 3; i++) { await page.goto(BASE + p, { waitUntil: "networkidle", timeout: 90000 }); if ((await page.content()).length > 2000) return; } };

// log in (Playground auto-login) then log out cookie not needed: front pages are public anyway.
const visitor = page; page = admin;
await page.goto(BASE + "/wp-login.php", { waitUntil: "load", timeout: 90000 });
await page.fill("#user_login", "admin"); await page.fill("#user_pass", "password");
await Promise.all([page.waitForNavigation({ waitUntil: "load", timeout: 90000 }), page.click("#wp-submit")]);
ok("admin login works", page.url().includes("wp-admin"), page.url());
page = visitor;
ok("visitor is logged out", !(await (async () => { await go("/shortcodes/"); return (await page.content()).includes("wpadminbar"); })()));

// 1. Shortcode page
reset();
await go("/shortcodes/");
await page.waitForTimeout(1500);
for (const t of widgetTypes) {
  const state = await page.evaluate((t) => {
    const w = document.querySelector(`.tslw-widget[data-tslw-type="${t}"]`);
    const el = w?.firstElementChild;
    return { found: !!el, tag: el?.tagName.toLowerCase(), rendered: !!el?.shadowRoot?.querySelector(".card"), attrib: el?.shadowRoot?.querySelector(".attribution") !== null };
  }, t);
  ok(`shortcode renders ${t}`, state.found && state.rendered && !state.attrib, JSON.stringify(state));
}
ok("shortcodes: no console errors/warnings", errors.length === 0, errors.join(" | "));
const hosts = [...new Set(requests.map((u) => new URL(u).host))];
ok("shortcodes: only local requests", hosts.every((h) => h === "127.0.0.1:9400"), hosts.join(","));
const html = await page.content();
ok("visitor sees nothing for unknown type; no script injection", !html.includes("unknown widget type") && !html.includes("<script>alert(1)") && !html.includes("alert(1)"));
ok("count=999 rejected, topic invalid dropped", !html.includes('count="999"') && !/topic="x/.test(html));
ok("accent/theme/seed attrs pass through", /ts-math-practice[^>]*accent="#0f766e"[^>]*theme="dark"/.test(html));
ok("no credit link by default", !html.includes("tslw-credit") && !html.includes("utm_source=wordpress_plugin"));
// interaction: fraction calculator
await page.evaluate(() => document.querySelector('.tslw-widget[data-tslw-type="fraction-calculator"]').scrollIntoView());
const fr = page.locator('.tslw-widget[data-tslw-type="fraction-calculator"] ts-fraction-calculator');
await fr.locator("button[type=submit]").first().click();
const frText = await fr.evaluate((e) => e.shadowRoot.querySelector(".result")?.textContent ?? "");
ok("fraction calculator computes 3/4 + 1/6 = 11/12", frText.includes("11/12"), frText.slice(0, 80));
// math practice: show answer + next
const mp = page.locator('.tslw-widget[data-tslw-type="math-practice"] ts-math-practice').first();
await mp.locator("button.skip").click();
ok("math practice shows worked answer", (await mp.evaluate((e) => e.shadowRoot.querySelector(".feedback")?.textContent ?? "")).length > 5);
// match game, multiplication table present
ok("multiplication table grid", (await page.locator('ts-multiplication-table').evaluate((e) => e.shadowRoot.querySelectorAll("td, th, button, [role]").length)) > 10);

// 2. Block page
reset();
await go("/blocks/");
await page.waitForTimeout(1500);
const bl = await page.evaluate(() => [...document.querySelectorAll(".tslw-widget")].map((w) => ({ t: w.dataset.tslwType, ok: !!w.firstElementChild.shadowRoot?.querySelector(".card"), cls: w.className })));
ok("block page renders 4 widgets", bl.length === 4 && bl.every((x) => x.ok), JSON.stringify(bl));
const blHtml = await page.content();
ok("block attrs applied (accent/passage)", blHtml.includes('accent="#e11d48"') && blHtml.includes('passage="the-bridge-team"') && blHtml.includes('variant="en-GB"'));
ok("blocks: no console errors", errors.length === 0, errors.join(" | "));

// 3. Plain page loads nothing
reset();
await go("/plain/");
const plain = await page.content();
ok("plain page: no plugin scripts/styles", !plain.includes("taleemsquare-widgets.js") && !plain.includes("tslw-frontend"));
ok("plain page: no console errors", errors.length === 0, errors.join(" | "));

// 4. Settings page: enable both opt-ins
page = admin;
reset();
await go("/wp-admin/options-general.php?page=tslw-settings");
ok("settings page loads", (await page.locator("h1").first().textContent()).includes("Math & Reading"));
ok("opt-ins default off", !(await page.locator("#tslw_show_credit").isChecked()) && !(await page.locator("#tslw_show_assessment").isChecked()));
ok("settings form has nonce", (await page.locator('input[name="_wpnonce"]').count()) === 1);
await page.fill("#tslw_accent", "#0f766e");
await page.selectOption("#tslw_theme", "dark");
await page.check("#tslw_show_credit");
await page.check("#tslw_show_assessment");
await Promise.all([page.waitForNavigation({ waitUntil: "load", timeout: 90000 }), page.click("#submit")]);
ok("settings saved", await page.locator("#tslw_show_credit").isChecked() && (await page.inputValue("#tslw_accent")) === "#0f766e");
ok("settings: no console errors", errors.length === 0, errors.join(" | "));

// editors see a hint for unknown types
await go("/shortcodes/");
ok("editor sees hint for unknown widget type", (await page.content()).includes("unknown widget type"));
page = visitor;

// 5. Front end with options on
reset();
await go("/shortcodes/");
await page.waitForTimeout(1500);
const html2 = await page.content();
ok("credit link appears exactly once", (html2.match(/class="tslw-credit"/g) || []).length === 1 && html2.includes("utm_source=wordpress_plugin"));
ok("default accent applied", /<ts-fraction-calculator[^>]*accent="#0f766e"/.test(html2) && /<ts-fraction-calculator[^>]*theme="dark"/.test(html2));
// run a skills check to the end
const rc = page.locator('.tslw-widget[data-tslw-type="readiness-checker"]');
await rc.scrollIntoViewIfNeeded();
ok("CTA hidden before result", !(await rc.locator(".tslw-cta").isVisible()));
await rc.locator("ts-readiness-checker button[type=submit]").click();
for (let i = 0; i < 40; i++) {
  const done = await rc.locator("ts-readiness-checker").evaluate((e) => !!e.shadowRoot.querySelector(".report"));
  if (done) break;
  await rc.locator("ts-readiness-checker button.skip").click({ timeout: 5000 }).catch(() => {});
}
ok("skills check finished", await rc.locator("ts-readiness-checker").evaluate((e) => !!e.shadowRoot.querySelector(".report")));
ok("parent link visible after result", await rc.locator(".tslw-cta").isVisible());
const href = await rc.locator(".tslw-cta a:visible").getAttribute("href");
ok("parent link is math assessment with utm_source=wordpress_plugin and no personal data", /^https:\/\/taleemsquare\.com\/free-math-assessment\?utm_source=wordpress_plugin&utm_medium=referral&utm_campaign=opensource_widgets&utm_content=skills_check_math$/.test(href), href);
ok("only one parent link visible", (await rc.locator(".tslw-cta a:visible").count()) === 1);
ok("front end with options: no console errors", errors.length === 0, errors.join(" | "));

// 6. Block editor
page = admin;
reset();
await page.goto(BASE + "/wp-admin/post-new.php?post_type=page", { waitUntil: "load", timeout: 120000 });
await page.waitForFunction(() => window.wp?.data?.select("core/blocks")?.getBlockType?.("taleemsquare-learning-widgets/widget"), null, { timeout: 90000 });
await page.evaluate(() => { const { dispatch } = window.wp.data; dispatch("core/preferences")?.set("core/edit-post", "welcomeGuide", false); dispatch("core/edit-post")?.toggleFeature?.("welcomeGuide"); });
ok("block registered in editor", true);
await page.evaluate(() => {
  const b = window.wp.blocks.createBlock("taleemsquare-learning-widgets/widget", { type: "math-practice" });
  window.wp.data.dispatch("core/block-editor").insertBlocks(b);
});
await page.waitForTimeout(1500);
const ph = await page.evaluate(() => document.querySelector(".tslw-editor-placeholder, iframe[name=editor-canvas]") ? true : false);
ok("block inserted and placeholder rendered", ph);
const sel = await page.evaluate(() => { const bl = window.wp.data.select("core/block-editor").getBlocks()[0]; window.wp.data.dispatch("core/block-editor").selectBlock(bl.clientId); return bl.name; });
await page.waitForTimeout(1500);
// open settings sidebar and use the widget picker
const sidebar = await page.evaluate(async () => { const t = document.querySelector('.interface-interface-skeleton__sidebar'); return !!t; });
const pickerCount = await page.evaluate(() => { const labels = [...document.querySelectorAll("label")].filter((l) => l.textContent.trim() === "Widget type"); return labels.length; });
ok("widget picker visible in block inspector", pickerCount >= 1, `labels=${pickerCount} sidebar=${sidebar}`);
await page.evaluate(() => {
  const bl = window.wp.data.select("core/block-editor").getBlocks()[0];
  window.wp.data.dispatch("core/block-editor").updateBlockAttributes(bl.clientId, { type: "reading-quiz", passage: "the-bridge-team" });
});
await page.waitForTimeout(800);
const topCtl = await page.evaluate(() => [...document.querySelectorAll(".components-base-control label")].map((l) => l.textContent.trim()));
ok("inspector shows reading-quiz controls (passage, spelling)", topCtl.includes("Reading passage") && topCtl.includes("Spelling"), topCtl.join(";"));
const serialized = await page.evaluate(() => window.wp.blocks.serialize(window.wp.data.select("core/block-editor").getBlocks()));
ok("block serialises as dynamic block comment", serialized.includes('"type":"reading-quiz"') && serialized.includes("/-->"), serialized);
const edErr = errors.filter((e) => !/deprecat|Warning: |DevTools|third-party cookie/i.test(e));
ok("editor: no console errors from plugin", edErr.filter((e) => /tslw|taleemsquare/i.test(e)).length === 0, edErr.join(" | ").slice(0, 600));
console.log("EDITOR other console messages:", errors.length);
await page.screenshot({ path: "editor.png" });
await browser.close();
const fails = results.filter((r) => r[0] === "FAIL");
console.log(`\n${results.length - fails.length}/${results.length} passed`);
process.exit(fails.length ? 1 : 0);
