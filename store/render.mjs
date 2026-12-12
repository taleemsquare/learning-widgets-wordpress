import { chromium } from "/home/claude/w/wp-plugin/tools/node_modules/playwright-core/index.mjs";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
for (const [w, scale, name] of [[772, 1, "banner-772x250.png"], [772, 2, "banner-1544x500.png"]]) {
  const p = await (await b.newContext({ viewport: { width: 772, height: 250 }, deviceScaleFactor: scale })).newPage();
  await p.goto("file:///home/claude/w/wp-plugin/store/banner.html"); await p.waitForTimeout(400);
  await p.screenshot({ path: "/home/claude/w/wp-plugin/store/assets/" + name });
}
for (const [px, name] of [[256, "icon-256x256.png"], [128, "icon-128x128.png"]]) {
  const p = await (await b.newContext({ viewport: { width: 256, height: 256 }, deviceScaleFactor: px / 256 })).newPage();
  await p.goto("file:///home/claude/w/wp-plugin/store/icon.html"); await p.waitForTimeout(300);
  await p.screenshot({ path: "/home/claude/w/wp-plugin/store/assets/" + name });
}
await b.close();
