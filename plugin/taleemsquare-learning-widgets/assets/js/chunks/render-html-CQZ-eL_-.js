/*! @taleemsquare/widgets 0.1.0 | MIT License | Copyright (c) TaleemSquare */
// ../worksheet-generator/src/render-html.ts
var e = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function t(t) {
	return t.replace(/[&<>"']/g, (t) => e[t]);
}
function n(e) {
	if (!e) return null;
	try {
		let t = new URL(e);
		return t.protocol === "https:" ? t.toString() : null;
	} catch {
		return null;
	}
}
function r(e) {
	return Math.max(...e.map((e) => e.prompt.length)) <= 48 ? 2 : 1;
}
function i(e) {
	return e.kind !== "choice" || !e.choices ? "" : `<div class="choices">${e.choices.map((e, n) => `<span class="choice"><span class="letter">${String.fromCharCode(65 + n)}</span> ${t(e)}</span>`).join("")}</div>`;
}
var a = (e) => `
  @page { size: ${e === "a4" ? "A4" : "letter"}; margin: 14mm 14mm 16mm; }
  * { box-sizing: border-box; }
  body { font-family: "Helvetica Neue", Arial, sans-serif; color: #132a46; margin: 0; font-size: 12pt; line-height: 1.45; }
  .sheet { max-width: 190mm; margin: 0 auto; padding: 8mm 0; }
  header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #132a46; padding-bottom: 6px; margin-bottom: 14px; gap: 12px; }
  h1 { font-size: 18pt; margin: 0; }
  h2 { font-size: 14pt; margin: 0 0 10px; }
  .sub { color: #475569; font-size: 10pt; margin: 2px 0 0; }
  .meta { text-align: right; font-size: 9pt; color: #475569; }
  .name { display: flex; gap: 18px; font-size: 11pt; margin: 0 0 16px; }
  .name span { flex: 1; border-bottom: 1px solid #94a3b8; padding-bottom: 2px; }
  ol.questions { margin: 0; padding: 0; list-style: none; counter-reset: q; display: grid; gap: 14px 28px; }
  ol.questions.cols-2 { grid-template-columns: 1fr 1fr; }
  ol.questions > li { counter-increment: q; break-inside: avoid; display: grid; grid-template-columns: 2.2em 1fr; }
  ol.questions > li::before { content: counter(q) "."; font-weight: 700; }
  .answer-line { display: block; border-bottom: 1px solid #94a3b8; height: 1.6em; margin-top: 4px; width: 75%; }
  .choices { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 4px; }
  .letter { display: inline-block; min-width: 1.4em; height: 1.4em; border: 1px solid #94a3b8; border-radius: 50%; text-align: center; font-size: 9pt; line-height: 1.35em; }
  .page-break { break-before: page; }
  ol.key { columns: 3; column-gap: 24px; padding-left: 1.6em; }
  ol.key li { break-inside: avoid; margin-bottom: 4px; }
  .solution { break-inside: avoid; margin-bottom: 12px; }
  .solution p { margin: 2px 0; }
  .solution .math { font-family: "Courier New", monospace; background: #f8fafc; padding: 1px 6px; border-radius: 3px; display: inline-block; }
  footer { margin-top: 24px; font-size: 8.5pt; color: #64748b; text-align: center; }
  footer a { color: inherit; }
  @media screen { body { background: #e2e8f0; } .sheet { background: #fff; padding: 14mm; margin: 16px auto; box-shadow: 0 1px 4px rgba(0,0,0,.15); } }
`;
function o(e, o = {}) {
	let s = o.paper ?? "letter", c = o.columns ?? r(e.questions), l = n(o.footerUrl), u = o.footerText || l ? `<footer>${o.footerText ? t(o.footerText) : ""}${l ? ` · <a href="${t(l)}">${t(new URL(l).host + new URL(l).pathname.replace(/\/$/, ""))}</a>` : ""}</footer>` : "", d = (n) => `
    <header>
      <div><h1>${t(n)}</h1><p class="sub">${t(e.subtitle)}</p></div>
      <div class="meta">Worksheet ID<br><strong>${t(e.id)}</strong></div>
    </header>`, f = e.questions.map((e) => `<li><div>${t(e.prompt)}${i(e)}${e.kind === "choice" ? "" : "<span class=\"answer-line\" aria-hidden=\"true\"></span>"}</div></li>`).join("\n"), p = `<section class="sheet">${d(e.title)}
    ${o.showNameLine === !1 ? "" : "<div class=\"name\"><span>Name:</span><span>Date:</span></div>"}
    <ol class="questions cols-${c}">${f}</ol>${u}</section>`;
	return o.includeAnswerKey !== !1 && (p += `<section class="sheet page-break">${d(`${e.title}: answer key`)}
      <ol class="key">${e.questions.map((e) => `<li>${t(e.answer)}</li>`).join("")}</ol>${u}</section>`), o.includeSolutions && (p += `<section class="sheet page-break">${d(`${e.title}: worked solutions`)}
      ${e.questions.map((e, n) => `<div class="solution"><h2>${n + 1}. ${t(e.prompt)}</h2>${e.solution.map((e) => `<p>${t(e.text)}${e.math ? ` <span class="math">${t(e.math)}</span>` : ""}</p>`).join("")}<p><strong>Answer: ${t(e.answer)}</strong></p></div>`).join("")}${u}</section>`), `<!DOCTYPE html>
<html lang="${t(o.lang ?? "en")}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${t(e.title)} (${t(e.id)})</title>
<style>${a(s)}</style>
</head>
<body>
${p}
</body>
</html>`;
}
export { o as n, r as t };
