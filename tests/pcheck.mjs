import { chromium } from "playwright-core";
const BASE = "http://127.0.0.1:9400";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await (await b.newContext({ viewport: { width: 1300, height: 1000 } })).newPage();
p.on("pageerror", (e) => console.log("pageerror", e.message));
await p.goto(BASE + "/wp-login.php"); await p.fill("#user_login", "admin"); await p.fill("#user_pass", "password");
await Promise.all([p.waitForNavigation({ timeout: 90000 }), p.click("#wp-submit")]);
await p.goto(BASE + "/wp-admin/plugins.php", { timeout: 90000 });
const act = p.locator('tr[data-plugin="plugin-check/plugin.php"] .activate a');
if (await act.count()) { await Promise.all([p.waitForNavigation({ timeout: 90000 }), act.first().click()]); }
await p.goto(BASE + "/wp-admin/tools.php?page=plugin-check", { timeout: 90000 });
await p.screenshot({ path: "pc-form.png" });
console.log(await p.locator("#plugin-check__plugins-dropdown option").allTextContents());
await p.selectOption("#plugin-check__plugins-dropdown", { value: "taleemsquare-learning-widgets/taleemsquare-learning-widgets.php" });
for (const c of ["general","plugin_repo","security","performance","accessibility"]) { const box = p.locator(`input[name="categories"][value="${c}"]`); if (await box.count() && !(await box.isChecked())) await box.check(); }
await p.click("#plugin-check__submit");
await p.waitForFunction(() => document.querySelector("#plugin-check__results") && !document.querySelector("#plugin-check__spinner.is-active, .plugin-check__spinner.is-active") , null, { timeout: 280000 }).catch(() => {});
await p.waitForTimeout(40000);
const txt = await p.locator("#plugin-check__results").innerText().catch(() => "(no results element)");
console.log("RESULTS:\n" + txt);
await p.screenshot({ path: "pc-result.png", fullPage: true });
await b.close();
