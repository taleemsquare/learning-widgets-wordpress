/*! @taleemsquare/widgets 0.1.0 | MIT License | Copyright (c) TaleemSquare | https://github.com/taleemsquare/k12-learning-tools | Bundles @taleemsquare/math-engine, assessment, curriculum, english-tools, worksheet-generator and report-generator (MIT; educational content CC BY 4.0). Third-party notices: see licenses.txt in the plugin root. */
import { n as e } from "./chunks/render-html-CQZ-eL_-.js";
// ../math-engine/src/rational.ts
function t(e, t) {
	if (!Number.isSafeInteger(e)) throw RangeError(`${t} must be a safe integer, got ${e}`);
}
function n(e, t) {
	let n = Math.abs(e), r = Math.abs(t);
	for (; r !== 0;) {
		let e = n % r;
		n = r, r = e;
	}
	return n;
}
function r(e, r) {
	if (e === 0 || r === 0) return 0;
	let i = Math.abs(e / n(e, r) * r);
	return t(i, "lcm"), i;
}
function i(e, r = 1) {
	if (t(e, "numerator"), t(r, "denominator"), r === 0) throw RangeError("denominator must not be zero");
	let i = r < 0 ? -1 : 1, a = n(e, r) || 1, o = i * e / a, s = Math.abs(r) / a;
	return {
		n: o === 0 ? 0 : o,
		d: s
	};
}
i(0), i(1);
function a(e, t) {
	let n = r(e.d, t.d);
	return i(e.n * (n / e.d) + t.n * (n / t.d), n);
}
function o(e, t) {
	return a(e, l(t));
}
function s(e, t) {
	let r = n(e.n, t.d) || 1, a = n(t.n, e.d) || 1;
	return i(e.n / r * (t.n / a), e.d / a * (t.d / r));
}
function c(e, t) {
	if (t.n === 0) throw RangeError("division by zero");
	return s(e, i(t.d, t.n));
}
function l(e) {
	return i(-e.n, e.d);
}
function u(e, t) {
	let n = o(e, t).n;
	return n === 0 ? 0 : n < 0 ? -1 : 1;
}
function d(e, t) {
	return e.n === t.n && e.d === t.d;
}
function f(e) {
	return e.n / e.d;
}
function p(e) {
	return e.d === 1 ? String(e.n) : `${e.n}/${e.d}`;
}
function m(e) {
	if (e.d === 1) return String(e.n);
	let t = Math.trunc(e.n / e.d);
	return t === 0 ? p(e) : `${t} ${Math.abs(e.n) % e.d}/${e.d}`;
}
function ee(e) {
	let t = e.d;
	for (; t % 2 == 0;) t /= 2;
	for (; t % 5 == 0;) t /= 5;
	return t === 1;
}
function te(e, t = 6) {
	if (ee(e)) {
		let t = e.n < 0, n = Math.abs(e.n), r = Math.floor(n / e.d);
		n %= e.d;
		let i = "";
		for (; n !== 0 && i.length < 20;) n *= 10, i += String(Math.floor(n / e.d)), n %= e.d;
		let a = i ? `${r}.${i}` : String(r);
		return t && a !== "0" ? `-${a}` : a;
	}
	return ne(f(e).toFixed(t));
}
function ne(e) {
	if (!e.includes(".")) return e;
	let t = e.replace(/0+$/, "").replace(/\.$/, "");
	return t === "-0" ? "0" : t;
}
function h(e) {
	let t = e.trim().replace(/[−–]/g, "-").replace(/,(?=\d{3}\b)/g, ""), n = /^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(t);
	if (n) {
		let e = n[1] === "-" ? -1 : 1, t = Number(n[2]), r = Number(n[3]), a = Number(n[4]);
		return a === 0 ? null : i(e * (t * a + r), a);
	}
	if (n = /^(-?\d+)\s*\/\s*(-?\d+)$/.exec(t)) {
		let e = Number(n[2]);
		return e === 0 ? null : i(Number(n[1]), e);
	}
	if (n = /^(-?)(\d*)\.(\d+)$/.exec(t)) {
		let e = n[1] === "-" ? -1 : 1, t = n[3] ?? "";
		if (t.length > 12) return null;
		let r = 10 ** t.length;
		return i(e * (Number(n[2] || "0") * r + Number(t)), r);
	}
	return (n = /^-?\d+$/.exec(t)) ? i(Number(t)) : null;
}
// ../math-engine/src/format.ts
function g(e) {
	let t = e < 0, n = String(Math.abs(Math.trunc(e))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	return t ? `-${n}` : n;
}
function _(e, t) {
	let n = 10 ** t, r = Math.abs(e) * n, i = Math.round(r * (1 + 4 * 2 ** -52)) / n;
	return e < 0 ? -i : i;
}
function v(e, t = 2) {
	let n = _(e, t), [r, i] = n.toFixed(t).split("."), a = i ? `${g(Number(r))}.${i}` : g(Number(r));
	return ne((n < 0 && !a.startsWith("-") ? "-" : "") + a);
}
// ../math-engine/src/calculators/types.ts
var y = class extends Error {
	name = "CalculatorInputError";
};
function re(e, t) {
	if (!Number.isFinite(e)) throw new y(`${t} must be a number`);
}
function ie(e, t) {
	if (re(e, t), e <= 0) throw new y(`${t} must be greater than zero`);
}
// ../math-engine/src/calculators/fractions.ts
function ae(e, t) {
	let n = h(e);
	if (!n) throw new y(`${t} is not a fraction, mixed number or decimal (try 3/4, 1 1/2 or 0.5)`);
	return n;
}
function b(e) {
	return p(e);
}
function oe(e) {
	let t = /^\s*(-?\d+)\s*\/\s*(-?\d+)\s*$/.exec(e);
	if (!t) throw new y("Enter a fraction such as 18/24");
	let r = Number(t[1]), a = Number(t[2]);
	if (a === 0) throw new y("The denominator cannot be zero");
	let o = i(r, a), s = n(r, a), c = [];
	return s <= 1 ? c.push({ text: `${r} and ${a} share no factor greater than 1, so ${r}/${a} is already in simplest form.` }) : (c.push({
		text: `Find the greatest common factor of ${r} and ${a}.`,
		math: `GCF(${Math.abs(r)}, ${Math.abs(a)}) = ${s}`
	}), c.push({
		text: "Divide the numerator and the denominator by it.",
		math: `${r} ÷ ${s} = ${r / s},  ${a} ÷ ${s} = ${a / s}`
	})), o.d !== 1 && Math.abs(o.n) > o.d && c.push({
		text: "As a mixed number:",
		math: m(o)
	}), {
		result: p(o),
		value: o,
		steps: c
	};
}
function se(e, t, n) {
	let i = ae(e, "The first number"), l = ae(n, "The second number"), u = [];
	(e.trim().includes(" ") || n.trim().includes(" ") || e.includes(".") || n.includes(".")) && u.push({
		text: "Write both numbers as fractions.",
		math: `${b(i)} ${t} ${b(l)}`
	});
	let d;
	if (t === "+" || t === "-") {
		let e = r(i.d, l.d), n = i.n * (e / i.d), s = l.n * (e / l.d);
		i.d !== l.d && u.push({
			text: `Use a common denominator. The least common multiple of ${i.d} and ${l.d} is ${e}.`,
			math: `${b(i)} = ${n}/${e},  ${b(l)} = ${s}/${e}`
		});
		let c = t === "+" ? n + s : n - s;
		u.push({
			text: `${t === "+" ? "Add" : "Subtract"} the numerators and keep the denominator.`,
			math: `${n}/${e} ${t} ${s}/${e} = ${c}/${e}`
		}), d = t === "+" ? a(i, l) : o(i, l);
	} else if (t === "×") u.push({
		text: "Multiply the numerators together and the denominators together.",
		math: `(${i.n} × ${l.n}) / (${i.d} × ${l.d}) = ${i.n * l.n}/${i.d * l.d}`
	}), d = s(i, l);
	else {
		if (l.n === 0) throw new y("You cannot divide by zero");
		u.push({
			text: "Dividing by a fraction is the same as multiplying by its reciprocal (flip it).",
			math: `${b(i)} ÷ ${b(l)} = ${b(i)} × ${l.d}/${l.n}`
		}), u.push({
			text: "Multiply across.",
			math: `(${i.n} × ${l.d}) / (${i.d} × ${l.n}) = ${i.n * l.d}/${i.d * l.n}`
		}), d = c(i, l);
	}
	return u.push({
		text: "Simplify.",
		math: p(d)
	}), d.d !== 1 && Math.abs(d.n) > d.d && u.push({
		text: "As a mixed number:",
		math: m(d)
	}), ee(d) && d.d !== 1 && u.push({
		text: "As a decimal:",
		math: te(d)
	}), {
		result: p(d),
		value: d,
		steps: u
	};
}
// ../math-engine/src/calculators/percent-ratio.ts
function ce(e, t) {
	re(e, "Percent"), re(t, "Number");
	let n = _(e / 100 * t, 10);
	return {
		result: v(n, 4),
		value: n,
		steps: [{
			text: "Percent means 'out of 100', so write the percent as a decimal.",
			math: `${v(e, 6)}% = ${v(e / 100, 8)}`
		}, {
			text: "Multiply by the number.",
			math: `${v(e / 100, 8)} × ${v(t, 6)} = ${v(n, 4)}`
		}]
	};
}
function le(e, t) {
	re(e, "Part"), ie(Math.abs(t), "Whole");
	let n = _(e / t * 100, 10);
	return {
		result: `${v(n, 2)}%`,
		value: n,
		steps: [{
			text: "Divide the part by the whole.",
			math: `${v(e, 6)} ÷ ${v(t, 6)} = ${v(e / t, 6)}`
		}, {
			text: "Multiply by 100 to turn the decimal into a percent.",
			math: `${v(e / t, 6)} × 100 = ${v(n, 2)}%`
		}]
	};
}
function ue(e, t) {
	re(t, "New value"), ie(Math.abs(e), "Original value");
	let n = t - e, r = _(n / Math.abs(e) * 100, 10), i = n >= 0 ? "increase" : "decrease";
	return {
		result: `${v(Math.abs(r), 2)}% ${i}`,
		value: r,
		steps: [
			{
				text: "Find the change.",
				math: `${v(t, 6)} − ${v(e, 6)} = ${v(n, 6)}`
			},
			{
				text: "Divide the change by the original value.",
				math: `${v(n, 6)} ÷ ${v(e, 6)} = ${v(n / e, 6)}`
			},
			{
				text: `Multiply by 100. A ${n >= 0 ? "positive" : "negative"} result is a percent ${i}.`,
				math: `${v(r, 2)}%`
			}
		]
	};
}
// ../math-engine/src/expression.ts
var de = {
	"⁰": "0",
	"¹": "1",
	"²": "2",
	"³": "3",
	"⁴": "4",
	"⁵": "5",
	"⁶": "6",
	"⁷": "7",
	"⁸": "8",
	"⁹": "9"
};
function fe(e) {
	return e.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (e) => `^${[...e].map((e) => de[e]).join("")}`).replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
}
function pe(e, t) {
	let n = [], r = 0;
	for (; r < e.length;) {
		let i = e[r];
		if (/[0-9.]/.test(i)) {
			let t = r;
			for (; t < e.length && /[0-9.]/.test(e[t]);) t++;
			let i = Number(e.slice(r, t));
			if (!Number.isFinite(i)) return null;
			n.push({
				t: "num",
				v: i
			}), r = t;
		} else if (i.toLowerCase() === t.toLowerCase()) n.push({ t: "var" }), r++;
		else if ("+-*/^".includes(i)) n.push({
			t: "op",
			v: i
		}), r++;
		else if (i === "(" || i === "[") n.push({ t: "(" }), r++;
		else if (i === ")" || i === "]") n.push({ t: ")" }), r++;
		else return null;
	}
	let i = [];
	for (let e of n) {
		let t = i[i.length - 1], n = t && (t.t === "num" || t.t === "var" || t.t === ")"), r = e.t === "num" || e.t === "var" || e.t === "(";
		n && r && i.push({
			t: "op",
			v: "*"
		}), i.push(e);
	}
	return i;
}
function me(e, t = "x") {
	let n = pe(fe(e), t);
	if (!n || n.length === 0) return null;
	let r = n, i = 0, a = () => r[i];
	function o() {
		let e = s();
		if (!e) return null;
		for (;;) {
			let t = a();
			if (t?.t === "op" && (t.v === "+" || t.v === "-")) {
				i++;
				let n = s();
				if (!n) return null;
				let r = e;
				e = t.v === "+" ? (e) => r(e) + n(e) : (e) => r(e) - n(e);
			} else return e;
		}
	}
	function s() {
		let e = c();
		if (!e) return null;
		for (;;) {
			let t = a();
			if (t?.t === "op" && (t.v === "*" || t.v === "/")) {
				i++;
				let n = c();
				if (!n) return null;
				let r = e;
				e = t.v === "*" ? (e) => r(e) * n(e) : (e) => r(e) / n(e);
			} else return e;
		}
	}
	function c() {
		let e = a();
		if (e?.t === "op" && (e.v === "-" || e.v === "+")) {
			i++;
			let t = c();
			return t ? e.v === "-" ? (e) => -t(e) : t : null;
		}
		return l();
	}
	function l() {
		let e = u();
		if (!e) return null;
		let t = a();
		if (t?.t === "op" && t.v === "^") {
			i++;
			let t = c();
			return t ? (n) => e(n) ** t(n) : null;
		}
		return e;
	}
	function u() {
		let e = r[i++];
		if (!e) return null;
		if (e.t === "num") return () => e.v;
		if (e.t === "var") return (e) => e;
		if (e.t === "(") {
			let e = o();
			return !e || r[i++]?.t !== ")" ? null : e;
		}
		return null;
	}
	let d = o();
	return !d || i !== r.length ? null : d;
}
var he = [
	-3.5,
	-2,
	-1,
	-.5,
	0,
	.75,
	1,
	2,
	3.25,
	5
];
function ge(e, t, n = "x") {
	let r = me(e, n), i = me(t, n);
	if (!r || !i) return !1;
	for (let e of he) {
		let t = r(e), n = i(e);
		if (!Number.isFinite(t) || !Number.isFinite(n)) {
			if (Number.isFinite(t) !== Number.isFinite(n)) return !1;
		} else if (Math.abs(t - n) > 1e-9 * Math.max(1, Math.abs(t), Math.abs(n))) return !1;
	}
	return !0;
}
// ../math-engine/src/questions/check.ts
var x = {
	correct: !0,
	feedback: "Correct!"
};
function S(e = "Not quite. Check your working and try again.") {
	return {
		correct: !1,
		feedback: e
	};
}
function _e(e) {
	return e.toLowerCase().normalize("NFKC").replace(/[−–—]/g, "-").replace(/[’‘]/g, "'").replace(/[.,!?;:"]+$/g, "").replace(/\s+/g, " ").trim();
}
var ve = (e) => _e(e).replace(/\s+/g, "");
function ye(e, t) {
	let n = e.trim().replace(/[−–]/g, "-"), r = t ?? "[a-z]";
	return n = n.replace(RegExp(`^\\s*${r}\\s*=\\s*`, "i"), ""), n = n.replace(/^\$/, "").replace(/\s*(%|°|degrees?|[a-z]{1,3}²?|[a-z]{1,3}³?|units?)\s*$/i, ""), n.trim();
}
function be(e, t) {
	return h(ye(e, t));
}
function xe(e, t) {
	let r = e.trim();
	if (!t || t === "any" || t === "factored") return { ok: !0 };
	let i = /^-?\d+\s+\d+\s*\/\s*\d+$/.test(r), a = /^-?\d+\s*\/\s*\d+$/.exec(r);
	if (t === "mixed") {
		if (/^-?\d+$/.test(r)) return { ok: !0 };
		if (!i) return {
			ok: !1,
			message: "Right value, but write it as a mixed number (for example 2 3/4)."
		};
		let e = /(\d+)\s*\/\s*(\d+)$/.exec(r);
		return e && (Number(e[1]) >= Number(e[2]) || n(Number(e[1]), Number(e[2])) !== 1) ? {
			ok: !1,
			message: "Right value, but the fraction part should be proper and simplified."
		} : { ok: !0 };
	}
	if (t === "improper") return i ? {
		ok: !1,
		message: "Right value, but write it as an improper fraction (for example 11/4)."
	} : { ok: !0 };
	if (a && n(Number(a[0].split("/")[0]), Number(a[0].split("/")[1])) !== 1) return {
		ok: !1,
		message: "Right value, but simplify the fraction fully."
	};
	if (a && /\/\s*1$/.test(r)) return {
		ok: !1,
		message: "Right value, but write it as a whole number."
	};
	let o = i ? /(\d+)\s*\/\s*(\d+)$/.exec(r) : null;
	return o && n(Number(o[1]), Number(o[2])) !== 1 ? {
		ok: !1,
		message: "Right value, but simplify the fraction fully."
	} : { ok: !0 };
}
function Se(e, t) {
	let n = be(e.answer, e.variable), r = be(t, e.variable);
	if (!r) return S("Enter a number, for example 12, 3/4 or 0.5.");
	if (!n) return S();
	if (e.tolerance !== void 0) return Math.abs(f(r) - f(n)) <= e.tolerance + 1e-12 ? x : S();
	if (!d(r, n)) return S();
	let i = xe(ye(t, e.variable), e.form);
	return i.ok ? x : {
		correct: !1,
		almost: !0,
		feedback: i.message ?? "Right value, wrong form."
	};
}
function Ce(e) {
	let t = e.replace(/[−–]/g, "-").replace(/[(){}[\]]/g, " ").split(/\s*(?:,|;|\bor\b|\band\b)\s*/i).map((e) => e.trim()).filter(Boolean), n = [];
	for (let e of t) {
		let t = h(e.replace(/^[a-z]\s*=\s*/i, ""));
		if (!t) return null;
		n.push(f(t));
	}
	return n;
}
function we(e, t, n, r = 1e-9) {
	if (e.length !== t.length) return !1;
	let i = n ? e : [...e].sort((e, t) => e - t), a = n ? t : [...t].sort((e, t) => e - t);
	return i.every((e, t) => Math.abs(e - a[t]) <= r);
}
function Te(e) {
	let t = e.replace(/[−–]/g, "-"), n = /x\s*=\s*([^,;]+)[,;\s]+(?:and\s+)?y\s*=\s*(.+)/i.exec(t), r = n ? [n[1], n[2]] : t.replace(/[()]/g, "").split(/\s*[,;]\s*/);
	if (r.length !== 2) return null;
	let i = h(String(r[0]).trim()), a = h(String(r[1]).trim());
	return i && a ? [f(i), f(a)] : null;
}
function Ee(e, t) {
	let n = e.replace(/[−–]/g, "-").replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/\s+/g, ""), r = t.toLowerCase(), i = {
		"<": ">",
		">": "<",
		"<=": ">=",
		">=": "<="
	}, a = RegExp(`^${r}(<=|>=|<|>)(.+)$`, "i").exec(n);
	if (a) {
		let e = h(a[2]);
		return e ? {
			op: a[1],
			value: f(e)
		} : null;
	}
	if (a = RegExp(`^(.+?)(<=|>=|<|>)${r}$`, "i").exec(n)) {
		let e = h(a[1]);
		return e ? {
			op: i[a[2]],
			value: f(e)
		} : null;
	}
	return null;
}
function De(e) {
	let t = e.toLowerCase().replace(/\./g, "").replace(/\s+/g, ""), n = /^(\d{1,2}):(\d{2})(am|pm)?$/.exec(t);
	if (!n) return null;
	let r = Number(n[1]), i = Number(n[2]);
	if (i > 59 || r > 23) return null;
	if (n[3]) {
		if (r < 1 || r > 12) return null;
		r = n[3] === "am" ? r === 12 ? 0 : r : r === 12 ? 12 : r + 12;
	}
	return r * 60 + i;
}
function Oe(e) {
	let t = fe(e);
	return /^-?[0-9]*[a-z]?(\([^()]+\))+(\^\d)?$/i.test(t) && (t.match(/\(/g) ?? []).length >= 1 && !/\)[+-]/.test(t);
}
function ke(e, t) {
	if (!t?.trim()) return S("Type an answer first.");
	try {
		switch (e.kind) {
			case "integer":
			case "number":
			case "fraction": return Se(e, t);
			case "choice": {
				let n = (e) => e.normalize("NFKC").replace(/[\u2212\u2013\u2014]/g, "-").replace(/[’‘]/g, "'").replace(/[“”]/g, "\"").replace(/\s+/g, " ").trim(), r = (e) => n(e).toLowerCase(), i = r(t), a = e.choices ?? [], o = a.find((e) => n(e) === n(t)), s = a.filter((e) => r(e) === i), c = o ?? (s.length === 1 ? s[0] : /^[a-z]$/.test(i) && s.length === 0 ? a[i.charCodeAt(0) - 97] : void 0);
				return c !== void 0 && n(c) === n(e.answer) ? x : S();
			}
			case "text": {
				let n = ve(t);
				return [e.answer, ...e.accept ?? []].some((e) => ve(e) === n) ? x : S();
			}
			case "expression": {
				let n = e.variable ?? "x", r = t.replace(/^\s*[a-z]\s*'?\s*(\([a-z]\))?\s*=\s*/i, "");
				return me(r, n) ? ge(r, e.answer, n) ? e.form === "factored" && !Oe(r) ? {
					correct: !1,
					almost: !0,
					feedback: "Equivalent, but write it in factored form, e.g. (x + 2)(x − 3)."
				} : x : S() : S("That expression could not be read. Use ^ for powers, e.g. x^2 + 3x.");
			}
			case "inequality": {
				let n = e.variable ?? "x", r = Ee(e.answer, n), i = Ee(t, n);
				return i ? r && r.op === i.op && Math.abs(r.value - i.value) < 1e-9 ? x : S() : S(`Write the answer like ${n} < 4 or ${n} ≥ -2.`);
			}
			case "pair": {
				let n = Te(e.answer), r = Te(t);
				return r ? n && we(n, r, !0) ? x : S() : S("Write the answer like x = 2, y = -1 or (2, -1).");
			}
			case "set": {
				let n = Ce(e.answer), r = Ce(t);
				if (!r) return S("List the values separated by commas or 'or'.");
				let i = (e) => [...new Set(e.map((e) => Math.round(e * 1e9) / 1e9))];
				return n && we(i(n), i(r), !1, e.tolerance ?? 1e-9) ? x : S();
			}
			case "time": {
				let n = De(e.answer), r = De(t);
				return r === null ? S("Write a time like 4:15 PM.") : n === r ? x : S();
			}
		}
	} catch {
		return S();
	}
	return S();
}
// ../math-engine/src/random.ts
function Ae(e) {
	if (!Number.isFinite(e)) throw RangeError("seed must be a finite number");
	let t = e >>> 0, n = () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	}, r = (e, t) => {
		if (t < e) throw RangeError(`empty range ${e}..${t}`);
		return e + Math.floor(n() * (t - e + 1));
	};
	return {
		seed: e >>> 0,
		next: n,
		int: r,
		nonZero(e, t) {
			if (e === 0 && t === 0) throw RangeError("range contains only zero");
			for (;;) {
				let n = r(e, t);
				if (n !== 0) return n;
			}
		},
		pick(e) {
			if (e.length === 0) throw RangeError("cannot pick from an empty list");
			return e[r(0, e.length - 1)];
		},
		shuffle(e) {
			let t = [...e];
			for (let e = t.length - 1; e > 0; e--) {
				let n = r(0, e);
				[t[e], t[n]] = [t[n], t[e]];
			}
			return t;
		},
		chance(e) {
			return n() < e;
		}
	};
}
function C(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function je(e, t) {
	return C(`${e >>> 0}:${t}`);
}
// ../math-engine/src/questions/helpers.ts
function w(e) {
	if (Number.isInteger(e)) {
		let t = g(e);
		return t.startsWith("-") ? `−${t.slice(1)}` : t;
	}
	let t = String(e);
	return t.startsWith("-") ? `−${t.slice(1)}` : t;
}
function Me(e) {
	return Number.isInteger(e) ? g(e) : String(e);
}
function Ne(e) {
	return p(e).replace(/^-/, "−");
}
function T(e) {
	return e < 0 ? `(${w(e)})` : w(e);
}
function Pe(e) {
	return m(e).replace(/^-/, "−");
}
function E(e, t) {
	return t === void 0 ? { text: e } : {
		text: e,
		math: t
	};
}
function D(e, t, n, r = {}) {
	return {
		prompt: e,
		answer: Me(t),
		kind: Number.isInteger(t) ? "integer" : "number",
		solution: n,
		...r
	};
}
function O(e, t, n, r, i = {}) {
	if (!n.includes(t)) throw Error(`choice answer ${t} missing from ${n.join(",")}`);
	if (new Set(n).size !== n.length) throw Error(`duplicate choices ${n.join(",")}`);
	return {
		prompt: e,
		answer: t,
		kind: "choice",
		choices: n,
		solution: r,
		...i
	};
}
function Fe(e, t) {
	return e < t ? "<" : e > t ? ">" : "=";
}
// ../math-engine/src/questions/topics/advanced.ts
function Ie(e) {
	let t = e.length - 1, n = [];
	return e.forEach((e, r) => {
		if (e === 0) return;
		let i = t - r, a = Math.abs(e), o = i === 0 ? `${a}` : `${a === 1 ? "" : a}x${i > 1 ? `^${i}` : ""}`;
		n.push(n.length === 0 ? e < 0 ? `-${o}` : o : `${e < 0 ? "-" : "+"} ${o}`);
	}), n.length ? n.join(" ") : "0";
}
var Le = (e) => e.replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/\^4/g, "⁴").replace(/(^|\s)-/g, "$1−"), Re = [
	{
		id: "right-triangle-trig",
		title: "Right-triangle trigonometry",
		strand: "trigonometry",
		grades: [9, 11],
		description: "Use sine, cosine and tangent to find sides and angles of right triangles.",
		generate(e, t) {
			let n = e.pick([
				20,
				25,
				30,
				35,
				40,
				50,
				55,
				60,
				65,
				70
			]), r = n * Math.PI / 180, i = e.int(4, 20);
			if (t === 1) {
				let e = _(i * Math.sin(r), 1);
				return D(`In a right triangle, the hypotenuse is ${i} cm and one acute angle is ${n}°. Find the side opposite that angle, to 1 decimal place.`, e, [E("sin θ = opposite ÷ hypotenuse, so opposite = hypotenuse × sin θ.", `${i} × sin ${n}° ≈ ${v(e, 1)}`)], { tolerance: .05 });
			}
			if (t === 2) {
				let e = _(i * Math.tan(r), 1);
				return D(`In a right triangle, the side adjacent to a ${n}° angle is ${i} m. Find the opposite side, to 1 decimal place.`, e, [E("tan θ = opposite ÷ adjacent, so opposite = adjacent × tan θ.", `${i} × tan ${n}° ≈ ${v(e, 1)}`)], { tolerance: .05 });
			}
			let a = e.int(3, 15), o = e.int(3, 15), s = _(Math.atan(o / a) * 180 / Math.PI, 1);
			return D(`A right triangle has legs ${o} cm (opposite angle θ) and ${a} cm (adjacent to θ). Find θ in degrees, to 1 decimal place.`, s, [E("tan θ = opposite ÷ adjacent.", `tan θ = ${o}/${a}`), E("Use the inverse tangent.", `θ = tan⁻¹(${o}/${a}) ≈ ${v(s, 1)}°`)], { tolerance: .05 });
		}
	},
	{
		id: "logarithms",
		title: "Logarithms",
		strand: "functions-and-sequences",
		grades: [10, 12],
		description: "Evaluate logarithms and solve simple exponential equations.",
		generate(e, t) {
			let n = e.pick([
				2,
				3,
				5,
				10
			]), r = e.int(n === 2 ? 2 : 1, n === 2 ? 8 : n === 10 ? 6 : 4);
			if (t === 1) return D(`Evaluate log base ${n} of ${v(n ** r, 0)}.`, r, [E(`Ask: ${n} to what power gives ${v(n ** r, 0)}?`, `${n}^${r} = ${v(n ** r, 0)}`)]);
			if (t === 2) return D(`Solve for x: ${n}^x = ${v(n ** r, 0)}`, r, [E("Write both sides as powers of the same base and compare exponents.", `${n}^x = ${n}^${r}, so x = ${r}`)], { variable: "x" });
			let i = e.int(2, 6), a = e.int(2, 6);
			return D(`Simplify: log₂(${2 ** i}) + log₂(${2 ** a})`, i + a, [E("log a + log b = log(ab), or evaluate each term.", `${i} + ${a} = ${i + a}`)]);
		}
	},
	{
		id: "derivatives-power-rule",
		title: "Derivatives with the power rule",
		strand: "calculus",
		grades: [11, 12],
		description: "Differentiate polynomials using the power rule.",
		generate(e, t) {
			let n = t === 1 ? 2 : t === 2 ? 3 : 4, r = Array.from({ length: n + 1 }, (t, n) => n === 0 ? e.nonZero(-6, 6) : e.int(-9, 9)), i = r.slice(0, -1).map((e, t) => e * (n - t)), a = Ie(r), o = Ie(i);
			return {
				prompt: `Find f′(x) if f(x) = ${Le(a)}`,
				answer: o,
				kind: "expression",
				solution: [E("Power rule: the derivative of axⁿ is n·a·xⁿ⁻¹, and constants have derivative 0."), E("Differentiate each term.", `f′(x) = ${Le(o)}`)],
				hint: "Use ^ for powers, e.g. 6x^2 - 4x + 1."
			};
		}
	},
	{
		id: "counting-principles",
		title: "Permutations and combinations",
		strand: "statistics-and-probability",
		grades: [10, 12],
		description: "Count arrangements and selections with the multiplication principle, nPr and nCr.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(2, 6), n = e.int(2, 5);
				return D(`You have ${t} shirts and ${n} pairs of trousers. How many different outfits of one shirt and one pair of trousers can you make?`, t * n, [E("Multiply the number of choices for each part.", `${t} × ${n} = ${t * n}`)]);
			}
			let n = e.int(5, 10), r = e.int(2, 4), i = 1;
			for (let e = 0; e < r; e++) i *= n - e;
			let a = 1;
			for (let e = 2; e <= r; e++) a *= e;
			return t === 2 ? D(`${n} runners are in a race. In how many different ways can the top ${r} places (1st to ${[
				"",
				"",
				"2nd",
				"3rd",
				"4th"
			][r]}) be filled?`, i, [E("Order matters, so use permutations.", `${n}P${r} = ${Array.from({ length: r }, (e, t) => n - t).join(" × ")} = ${i}`)]) : D(`How many different groups of ${r} students can be chosen from ${n} students?`, i / a, [E("Order does not matter, so use combinations.", `${n}C${r} = ${n}P${r} ÷ ${r}! = ${i} ÷ ${a} = ${i / a}`)]);
		}
	},
	{
		id: "exponential-growth",
		title: "Exponential growth and decay",
		strand: "functions-and-sequences",
		grades: [9, 12],
		description: "Model repeated percentage change with y = a(1 ± r)ᵗ.",
		generate(e, t) {
			let n = e.pick([
				100,
				200,
				500,
				1e3,
				2e3
			]), r = e.pick([
				5,
				10,
				20,
				25,
				50
			]), i = e.int(2, t === 1 ? 3 : 5), a = t !== 2 || e.chance(.5), o = a ? 1 + r / 100 : 1 - r / 100, s = _(n * o ** i, 2);
			return t === 3 ? O(`Does y = ${n}(${v(o, 2)})^t show exponential growth or decay?`, a ? "Growth" : "Decay", ["Growth", "Decay"], [E(a ? "The growth factor is greater than 1, so the quantity grows." : "The factor is between 0 and 1, so the quantity decays.")]) : D(`A population of ${n} ${a ? "grows" : "shrinks"} by ${r}% each year. What is it after ${i} years? (Round to 2 decimal places.)`, s, [E(`Each year multiply by ${v(o, 2)}.`, `${n} × ${v(o, 2)}^${i}`), E("Evaluate.", v(s, 2))], { tolerance: .01 });
		}
	}
];
// ../math-engine/src/questions/topics/algebra.ts
function k(e, t, n = "x") {
	let r = e === 1 ? n : e === -1 ? `−${n}` : `${w(e)}${n}`;
	return t === 0 ? r : `${r} ${t < 0 ? "−" : "+"} ${Math.abs(t)}`;
}
function ze(e, t) {
	let n = "x^2";
	return e !== 0 && (n += ` ${e < 0 ? "-" : "+"} ${Math.abs(e) === 1 ? "" : Math.abs(e)}x`), t !== 0 && (n += ` ${t < 0 ? "-" : "+"} ${Math.abs(t)}`), n;
}
var Be = (e, t) => ze(e, t).replace("x^2", "x²").replace(/ - /g, " − "), A = (e) => e === 0 ? "x" : `(x ${e < 0 ? "+" : "-"} ${Math.abs(e)})`, Ve = [
	{
		id: "evaluate-expressions",
		title: "Evaluating expressions",
		strand: "algebra",
		grades: [6, 7],
		description: "Substitute values into algebraic expressions.",
		generate(e, t) {
			let n = t === 3 ? e.nonZero(-6, 6) : e.int(1, 10), r = e.int(2, 9), i = e.int(1, 20);
			if (t === 3) {
				let t = e.int(1, 3), a = t * n * n - r * n + i;
				return D(`Find the value of ${t === 1 ? "" : t}x² − ${r}x + ${i} when x = ${w(n)}.`, a, [E("Substitute and follow the order of operations.", `${t === 1 ? "" : `${t} × `}(${w(n)})² − ${r} × (${w(n)}) + ${i}`), E("Evaluate.", `${w(t * n * n)} − ${w(r * n)} + ${i} = ${w(a)}`)]);
			}
			let a = r * n + (t === 2 ? -i : i);
			return D(`Find the value of ${k(r, t === 2 ? -i : i)} when x = ${n}.`, a, [E("Replace x with its value.", `${r} × ${n} ${t === 2 ? "−" : "+"} ${i}`), E("Multiply first, then add or subtract.", `${r * n} ${t === 2 ? "−" : "+"} ${i} = ${a}`)]);
		}
	},
	{
		id: "one-step-equations",
		title: "One-step equations",
		strand: "algebra",
		grades: [6, 7],
		description: "Solve x + a = b, ax = b and x ÷ a = b.",
		generate(e, t) {
			let n = t === 3 ? e.nonZero(-15, 15) : e.int(1, 20), r = e.int(2, 12), i = t === 1 ? e.int(0, 1) : e.int(0, 2);
			if (i === 0) {
				let e = n + r;
				return D(`Solve: x + ${r} = ${w(e)}`, n, [E(`Subtract ${r} from both sides.`, `x = ${w(e)} − ${r} = ${w(n)}`)], { variable: "x" });
			}
			return i === 1 ? D(`Solve: ${r}x = ${w(r * n)}`, n, [E(`Divide both sides by ${r}.`, `x = ${w(r * n)} ÷ ${r} = ${w(n)}`)], { variable: "x" }) : D(`Solve: x ÷ ${r} = ${w(n)}`, n * r, [E(`Multiply both sides by ${r}.`, `x = ${w(n)} × ${r} = ${w(n * r)}`)], { variable: "x" });
		}
	},
	{
		id: "two-step-equations",
		title: "Two-step equations",
		strand: "algebra",
		grades: [7, 8],
		description: "Solve equations such as 3x + 5 = 20.",
		generate(e, t) {
			let n = t === 1 ? e.int(1, 12) : e.nonZero(-12, 12), r = t === 3 ? e.pick([
				-9,
				-8,
				-7,
				-6,
				-5,
				-4,
				-3,
				-2,
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			]) : e.int(2, 9), i = e.nonZero(-20, 20), a = r * n + i;
			return D(`Solve: ${k(r, i)} = ${w(a)}`, n, [
				E(`${i > 0 ? "Subtract" : "Add"} ${Math.abs(i)} ${i > 0 ? "from" : "to"} both sides.`, `${k(r, 0)} = ${w(a - i)}`),
				E(`Divide both sides by ${w(r)}.`, `x = ${w(a - i)} ÷ ${w(r)} = ${w(n)}`),
				E("Check.", `${w(r)} × ${T(n)} ${i < 0 ? "−" : "+"} ${Math.abs(i)} = ${w(a)}`)
			], { variable: "x" });
		}
	},
	{
		id: "multi-step-equations",
		title: "Multi-step equations",
		strand: "algebra",
		grades: [8, 9],
		description: "Solve equations with brackets and variables on both sides.",
		generate(e, t) {
			let n = e.nonZero(-10, 10);
			if (t === 1) {
				let t = e.int(2, 6), r = e.nonZero(-9, 9), i = t * (n + r);
				return D(`Solve: ${t}(x ${r < 0 ? "−" : "+"} ${Math.abs(r)}) = ${w(i)}`, n, [E(`Divide both sides by ${t}.`, `x ${r < 0 ? "−" : "+"} ${Math.abs(r)} = ${w(i / t)}`), E(`${r > 0 ? "Subtract" : "Add"} ${Math.abs(r)}.`, `x = ${w(n)}`)], { variable: "x" });
			}
			let r = e.int(2, 9), i = e.int(1, 8);
			for (; i === r;) i = e.int(1, 8);
			t === 3 && e.chance(.5) && ([r, i] = [-r, i]);
			let a = e.nonZero(-15, 15), o = (r - i) * n + a;
			return D(`Solve: ${k(r, a)} = ${k(i, o)}`, n, [
				E(`Subtract ${i}x from both sides.`, `${k(r - i, a)} = ${w(o)}`),
				E(`${a > 0 ? "Subtract" : "Add"} ${Math.abs(a)} on both sides.`, `${k(r - i, 0)} = ${w(o - a)}`),
				E(`Divide by ${w(r - i)}.`, `x = ${w(n)}`)
			], { variable: "x" });
		}
	},
	{
		id: "inequalities",
		title: "Solving inequalities",
		strand: "algebra",
		grades: [7, 9],
		description: "Solve linear inequalities, flipping the sign when dividing by a negative.",
		generate(e, t) {
			let n = e.int(-8, 12), r = t === 3 ? -e.int(2, 6) : t === 1 ? 1 : e.int(2, 6), i = e.nonZero(-10, 10), a = e.pick([
				"<",
				">",
				"≤",
				"≥"
			]), o = r * n + i, s = r < 0 ? {
				"<": ">",
				">": "<",
				"≤": "≥",
				"≥": "≤"
			}[a] : a, c = s.replace("≤", "<=").replace("≥", ">=");
			return {
				prompt: `Solve: ${k(r, i)} ${a} ${w(o)}`,
				answer: `x ${c} ${n}`,
				kind: "inequality",
				variable: "x",
				solution: [E(`${i > 0 ? "Subtract" : "Add"} ${Math.abs(i)} on both sides.`, `${k(r, 0)} ${a} ${w(o - i)}`), ...r === 1 ? [] : [E(r < 0 ? `Divide by ${w(r)}. Dividing by a negative number reverses the inequality sign.` : `Divide by ${r}.`, `x ${s} ${w(n)}`)]],
				hint: "Type the answer like x < 4 or x >= -2."
			};
		}
	},
	{
		id: "linear-functions",
		title: "Linear functions",
		strand: "functions-and-sequences",
		grades: [8, 9],
		description: "Evaluate f(x) = mx + b and find the input that gives an output.",
		generate(e, t) {
			let n = e.nonZero(-6, 6), r = e.int(-10, 10), i = e.int(-5, 8), a = n * i + r;
			if (t === 1) return D(`f(x) = ${k(n, r)}. Find f(${w(i)}).`, a, [E("Substitute the input.", `f(${w(i)}) = ${w(n)} × ${T(i)} ${r < 0 ? "−" : "+"} ${Math.abs(r)} = ${w(a)}`)]);
			if (t === 2) return D(`f(x) = ${k(n, r)}. For which x is f(x) = ${w(a)}?`, i, [E("Set the function equal to the output and solve.", `${k(n, r)} = ${w(a)}`), E("Solve for x.", `x = ${w(i)}`)], { variable: "x" });
			let o = i + e.int(1, 5), s = n * o + r;
			return D(`A line passes through (${w(i)}, ${w(a)}) and (${w(o)}, ${w(s)}). What is its y-intercept?`, r, [E("Find the slope.", `m = (${w(s)} − ${T(a)}) / (${w(o)} − ${T(i)}) = ${w(n)}`), E("Substitute a point into y = mx + b.", `${w(a)} = ${w(n)} × ${T(i)} + b, so b = ${w(r)}`)]);
		}
	},
	{
		id: "slope",
		title: "Slope of a line",
		strand: "functions-and-sequences",
		grades: [8, 9],
		description: "Find the slope between two points as a fraction in simplest form.",
		generate(e, t) {
			let n = e.int(-6, 6), r = e.int(-6, 6), a = t === 1 ? 1 : e.nonZero(-6, 6), o = e.int(-8, 8);
			t === 1 && (a = e.int(1, 4) === 1 ? 1 : e.pick([1, 2]));
			let s = n + a, c = r + o, l = i(o, a);
			return {
				prompt: `What is the slope of the line through (${w(n)}, ${w(r)}) and (${w(s)}, ${w(c)})?`,
				answer: p(l),
				kind: "fraction",
				form: "simplest",
				solution: [E("Slope = change in y ÷ change in x.", `(${w(c)} − ${T(r)}) / (${w(s)} − ${T(n)}) = ${w(o)}/${w(a)}`), E("Simplify.", p(l))]
			};
		}
	},
	{
		id: "systems-of-equations",
		title: "Systems of linear equations",
		strand: "algebra",
		grades: [8, 10],
		description: "Solve two linear equations in two unknowns by substitution or elimination.",
		generate(e, t) {
			let n = e.int(-6, 8), r = e.int(-6, 8), i = 1, a = 1, o = 1, s = -1;
			if (t >= 2) do
				i = e.nonZero(-5, 5), a = e.nonZero(-5, 5), o = e.nonZero(-5, 5), s = e.nonZero(-5, 5);
			while (i * s - o * a === 0 || t === 2 && Math.abs(a) !== 1);
			let c = i * n + a * r, l = o * n + s * r, u = (e, t, n) => `${k(e, 0)} ${t < 0 ? "−" : "+"} ${Math.abs(t) === 1 ? "" : Math.abs(t)}y = ${w(n)}`;
			return {
				prompt: `Solve the system:  ${u(i, a, c)}  and  ${u(o, s, l)}`,
				answer: `x = ${n}, y = ${r}`,
				kind: "pair",
				solution: [
					E("Eliminate one variable by adding or subtracting multiples of the equations (or substitute)."),
					E("Solve for the remaining variable, then substitute back.", `x = ${w(n)}, y = ${w(r)}`),
					E("Check in both equations.", `${u(i, a, c)} ✓  ${u(o, s, l)} ✓`)
				],
				hint: "Type the answer like x = 2, y = -1."
			};
		}
	},
	{
		id: "expand-binomials",
		title: "Expanding brackets",
		strand: "algebra",
		grades: [9, 10],
		description: "Multiply out a(x + b) and (x + p)(x + q).",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(2, 9), n = e.nonZero(-9, 9);
				return {
					prompt: `Expand: ${t}(x ${n < 0 ? "−" : "+"} ${Math.abs(n)})`,
					answer: `${t}x ${n < 0 ? "-" : "+"} ${Math.abs(t * n)}`,
					kind: "expression",
					solution: [E("Multiply each term inside the bracket by the number outside.", `${t} × x + ${t} × ${T(n)} = ${t}x ${n < 0 ? "−" : "+"} ${Math.abs(t * n)}`)]
				};
			}
			let n = e.nonZero(-9, 9), r = t === 3 ? -n : e.nonZero(-9, 9), i = n + r, a = n * r, o = (e) => `(x ${e < 0 ? "−" : "+"} ${Math.abs(e)})`;
			return {
				prompt: `Expand: ${o(n)}${o(r)}`,
				answer: ze(i, a),
				kind: "expression",
				solution: [E("Multiply each term in the first bracket by each term in the second (FOIL).", `x² ${r < 0 ? "−" : "+"} ${Math.abs(r)}x ${n < 0 ? "−" : "+"} ${Math.abs(n)}x ${a < 0 ? "−" : "+"} ${Math.abs(a)}`), E("Collect like terms.", Be(i, a))],
				hint: "Use ^ for powers, e.g. x^2 + 5x + 6."
			};
		}
	},
	{
		id: "factor-quadratics",
		title: "Factoring quadratics",
		strand: "algebra",
		grades: [9, 10],
		description: "Factor x² + bx + c into two binomials.",
		generate(e, t) {
			let n = e.nonZero(-9, 9), r = t === 1 ? e.int(1, 9) * Math.sign(n) : e.nonZero(-9, 9), i = -(n + r), a = n * r;
			return {
				prompt: `Factor completely: ${Be(i, a)}`,
				answer: `${A(n)}${A(r)}`,
				kind: "expression",
				form: "factored",
				solution: [E(`Find two numbers that multiply to ${w(a)} and add to ${w(i)}.`, `${w(-n)} × ${T(-r)} = ${w(a)},  ${w(-n)} + ${T(-r)} = ${w(i)}`), E("Write the factors.", `${A(n)}${A(r)}`.replace(/-/g, "−"))],
				hint: "Write it like (x + 2)(x - 3)."
			};
		}
	},
	{
		id: "quadratic-equations",
		title: "Solving quadratic equations",
		strand: "algebra",
		grades: [9, 11],
		description: "Solve quadratics with integer roots by factoring, and count real solutions.",
		generate(e, t) {
			if (t === 3) {
				let t = e.int(-10, 10), n = e.int(-15, 15), r = t * t - 4 * n, i = r > 0 ? "2" : r === 0 ? "1" : "0";
				return O(`How many real solutions does ${Be(t, n)} = 0 have?`, i, [
					"0",
					"1",
					"2"
				], [E("Use the discriminant b² − 4ac.", `${w(t)}² − 4 × 1 × ${w(n)} = ${w(r)}`), E(r > 0 ? "Positive discriminant: two real solutions." : r === 0 ? "Zero discriminant: one repeated solution." : "Negative discriminant: no real solutions.")]);
			}
			let n = e.int(-9, 9), r = e.int(-9, 9);
			t === 1 && (r = 0);
			let i = -(n + r), a = n * r, o = [.../* @__PURE__ */ new Set([n, r])].sort((e, t) => e - t);
			return {
				prompt: `Solve: ${Be(i, a)} = 0`,
				answer: o.map((e) => `x = ${e}`).join(" or "),
				kind: "set",
				solution: [E("Factor the left side.", `${A(n)}${A(r)} = 0`.replace(/-/g, "−")), E("Set each factor equal to zero.", o.map((e) => `x = ${w(e)}`).join(" or "))],
				hint: "List the solutions, e.g. x = -3 or x = 2."
			};
		}
	},
	{
		id: "sequences",
		title: "Arithmetic and geometric sequences",
		strand: "functions-and-sequences",
		grades: [8, 11],
		description: "Find the nth term of arithmetic and geometric sequences.",
		generate(e, t) {
			if (t <= 2) {
				let n = e.int(-10, 20), r = e.nonZero(-7, 9), i = t === 1 ? e.int(5, 8) : e.int(15, 60), a = [
					0,
					1,
					2,
					3
				].map((e) => n + e * r), o = n + (i - 1) * r;
				return D(`What is term number ${i} of the sequence ${a.map(w).join(", ")}, …?`, o, [E(`The common difference is ${w(r)}.`), E("Use aₙ = a₁ + (n − 1)d.", `${w(n)} + (${i} − 1) × ${T(r)} = ${w(o)}`)]);
			}
			let n = e.int(1, 5), r = e.pick([
				2,
				3,
				-2
			]), i = e.int(5, 8), a = [
				0,
				1,
				2,
				3
			].map((e) => n * r ** e), o = n * r ** (i - 1);
			return D(`What is term number ${i} of the geometric sequence ${a.map(w).join(", ")}, …?`, o, [E(`The common ratio is ${w(r)}.`), E("Use aₙ = a₁ × r^(n − 1).", `${n} × (${w(r)})^${i - 1} = ${w(o)}`)]);
		}
	}
], j = (e, t) => _(e / 10 ** t, t), M = (e) => v(e, 6), He = [
	{
		id: "decimal-place-value",
		title: "Decimal place value",
		strand: "decimals-and-percentages",
		grades: [4, 5],
		description: "Name the digit in the tenths, hundredths or thousandths place.",
		generate(e, t) {
			let n = t === 1 ? 1 : t === 2 ? 2 : 3, r = [
				"tenths",
				"hundredths",
				"thousandths"
			], i = e.int(0, 99), a = Array.from({ length: n }, () => e.int(1, 9)), o = `${i}.${a.join("")}`, s = e.int(0, n - 1);
			return D(`What digit is in the ${r[s]} place of ${o}?`, a[s], [E("Count places after the decimal point: tenths, hundredths, thousandths.", `The ${r[s]} digit of ${o} is ${a[s]}.`)]);
		}
	},
	{
		id: "decimal-add-subtract",
		title: "Adding and subtracting decimals",
		strand: "decimals-and-percentages",
		grades: [5, 6],
		description: "Add and subtract decimals by lining up the decimal points.",
		generate(e, t) {
			let n = t === 1 ? 1 : 2, r = j(e.int(10, 999), n), i = j(e.int(10, 999), t === 3 ? 1 : n), a = t >= 2 && e.chance(.5);
			a && i > r && ([r, i] = [i, r]);
			let o = _(a ? r - i : r + i, 3);
			return D(`${M(r)} ${a ? "−" : "+"} ${M(i)} = ?`, o, [E("Line up the decimal points (add zeros to make the same number of places if it helps).", `${r.toFixed(2)} ${a ? "−" : "+"} ${i.toFixed(2)}`), E(a ? "Subtract as with whole numbers." : "Add as with whole numbers.", M(o))]);
		}
	},
	{
		id: "decimal-multiply-divide",
		title: "Multiplying and dividing decimals",
		strand: "decimals-and-percentages",
		grades: [5, 6],
		description: "Multiply and divide decimals by whole numbers, powers of ten and decimals.",
		generate(e, t) {
			if (t === 1) {
				let t = j(e.int(11, 999), 2), n = e.pick([
					10,
					100,
					1e3
				]), r = _(t * n, 4);
				return D(`${M(t)} × ${n.toLocaleString("en-US")} = ?`, r, [E(`Multiplying by ${n} moves each digit ${String(n).length - 1} place${n > 10 ? "s" : ""} to the left (the decimal point moves right).`, M(r))]);
			}
			if (t === 2) {
				let t = j(e.int(11, 99), 1), n = e.int(2, 9), r = _(t * n, 4);
				return D(`${M(t)} × ${n} = ?`, r, [E(`Multiply ${Math.round(t * 10)} × ${n} = ${Math.round(t * 10) * n}, then put back 1 decimal place.`, M(r))]);
			}
			let n = j(e.int(2, 9), 1), r = e.int(2, 40), i = _(n * r, 4);
			return D(`${M(i)} ÷ ${M(n)} = ?`, r, [E("Multiply both numbers by 10 so the divisor is a whole number.", `${M(_(i * 10, 4))} ÷ ${Math.round(n * 10)}`), E("Divide.", String(r))]);
		}
	},
	{
		id: "fraction-decimal-percent",
		title: "Fractions, decimals and percentages",
		strand: "decimals-and-percentages",
		grades: [6, 7],
		description: "Convert between fractions, decimals and percentages.",
		generate(e, t) {
			let n = e.pick([
				2,
				4,
				5,
				8,
				10,
				20,
				25,
				50
			]), r = e.int(1, n - 1), a = i(r, n), o = te(a), s = _(r / n * 100, 4);
			return t === 1 ? D(`Write ${r}/${n} as a decimal.`, Number(o), [E(`Divide ${r} by ${n}, or make the denominator a power of 10.`, `${r}/${n} = ${o}`)]) : t === 2 ? {
				prompt: `Write ${o} as a percentage.`,
				answer: `${v(s, 4)}%`,
				accept: [v(s, 4)],
				kind: "number",
				solution: [E("Multiply by 100 (move the decimal point two places right).", `${o} × 100 = ${v(s, 4)}%`)]
			} : {
				prompt: `Write ${v(s, 4)}% as a fraction in simplest form.`,
				answer: p(a),
				kind: "fraction",
				form: "simplest",
				solution: [E("Write the percent over 100.", `${v(s, 4)}/100`), E("Simplify.", p(a))]
			};
		}
	},
	{
		id: "percent-of-number",
		title: "Percentage of a number",
		strand: "decimals-and-percentages",
		grades: [6, 7],
		description: "Find a percentage of an amount, including discounts.",
		generate(e, t) {
			let n = t === 1 ? e.pick([
				10,
				20,
				25,
				50,
				75
			]) : t === 2 ? e.pick([
				5,
				15,
				30,
				35,
				40,
				60,
				80
			]) : e.pick([
				12,
				15,
				18,
				35,
				45,
				65
			]), r = t === 3 ? e.int(4, 40) * 10 : e.int(2, 20) * 20, i = _(n / 100 * r, 4);
			if (t === 3) {
				let e = _(r - i, 4);
				return D(`A jacket costs $${r}. It is ${n}% off. What is the sale price in dollars?`, e, [E("Find the discount.", `${n}% of ${r} = ${M(i)}`), E("Subtract it from the price.", `${r} − ${M(i)} = ${M(e)}`)], { accept: [`$${M(e)}`] });
			}
			return D(`What is ${n}% of ${r}?`, i, [E("Change the percent to a decimal and multiply.", `${n / 100} × ${r} = ${M(i)}`)]);
		}
	},
	{
		id: "percent-change",
		title: "Percentage increase and decrease",
		strand: "decimals-and-percentages",
		grades: [7, 8],
		description: "Find the percentage change between two values.",
		generate(e, t) {
			let n = e.pick([
				20,
				25,
				40,
				50,
				80,
				120,
				200,
				250
			]), r = e.pick(t === 1 ? [
				10,
				20,
				25,
				50
			] : [
				5,
				15,
				30,
				35,
				40,
				60,
				75
			]), i = t === 1 || e.chance(.5), a = _(n * (1 + (i ? r : -r) / 100), 4);
			return {
				prompt: `A value changes from ${n} to ${M(a)}. What is the percentage ${i ? "increase" : "decrease"}?`,
				answer: `${r}%`,
				accept: [String(r)],
				kind: "number",
				solution: [E("Find the change.", `${M(a)} − ${n} = ${M(_(a - n, 4))}`), E("Divide by the original value and multiply by 100.", `${M(Math.abs(_(a - n, 4)))} ÷ ${n} × 100 = ${r}%`)]
			};
		}
	},
	{
		id: "ratios",
		title: "Simplifying ratios",
		strand: "ratio-and-proportion",
		grades: [6, 7],
		description: "Write ratios in simplest form and share amounts in a ratio.",
		generate(e, t) {
			let r = e.int(1, 9), i = e.int(1, 9);
			for (; n(r, i) !== 1 || r === i;) r = e.int(1, 9), i = e.int(1, 9);
			if (t === 3) {
				let t = (r + i) * e.int(2, 12), n = t / (r + i) * r;
				return D(`Share ${t} in the ratio ${r}:${i}. How much is the first share?`, n, [E(`There are ${r} + ${i} = ${r + i} parts.`), E("Find one part, then multiply.", `${t} ÷ ${r + i} = ${t / (r + i)},  × ${r} = ${n}`)]);
			}
			let a = e.int(2, t === 1 ? 6 : 15);
			return {
				prompt: `Write the ratio ${r * a}:${i * a} in simplest form.`,
				answer: `${r}:${i}`,
				accept: [`${r} : ${i}`, `${r} to ${i}`],
				kind: "text",
				solution: [E(`Divide both parts by their greatest common factor, ${a}.`, `${r * a} ÷ ${a} = ${r},  ${i * a} ÷ ${a} = ${i}`)]
			};
		}
	},
	{
		id: "unit-rate",
		title: "Unit rates",
		strand: "ratio-and-proportion",
		grades: [6, 7],
		description: "Find the rate for one unit (speed, price per item).",
		generate(e, t) {
			let n = e.pick([
				{
					what: "A car travels {a} km in {b} hours.",
					ask: "How many km does it travel per hour?"
				},
				{
					what: "{b} notebooks cost {a} dollars.",
					ask: "What is the cost of one notebook in dollars?"
				},
				{
					what: "A printer prints {a} pages in {b} minutes.",
					ask: "How many pages does it print per minute?"
				},
				{
					what: "A cyclist rides {a} miles in {b} hours.",
					ask: "What is the speed in miles per hour?"
				}
			]), r = e.int(2, t === 1 ? 5 : 12), i = t === 3 ? _(e.int(15, 95) / 2, 1) : e.int(3, 60), a = _(i * r, 2);
			return D(`${n.what.replace("{a}", M(a)).replace("{b}", String(r))} ${n.ask}`, i, [E("Divide the amount by the number of units.", `${M(a)} ÷ ${r} = ${M(i)}`)]);
		}
	},
	{
		id: "proportions",
		title: "Solving proportions",
		strand: "ratio-and-proportion",
		grades: [7, 8],
		description: "Solve a/b = c/x with cross-multiplication and scale-factor reasoning.",
		generate(e, t) {
			let n = e.int(1, 9), r = e.int(n + 1, 12), i = e.int(2, t === 1 ? 5 : 12);
			return t === 3 ? D(`A recipe uses ${n} cups of flour for ${r} muffins. How many cups are needed for ${r * i} muffins?`, n * i, [E("Set up a proportion.", `${n}/${r} = x/${r * i}`), E("Cross-multiply and solve.", `x = ${n} × ${r * i} ÷ ${r} = ${n * i}`)]) : e.chance(.5) ? D(`Solve for x:  ${n}/${r} = x/${r * i}`, n * i, [E(`The denominator is multiplied by ${i}.`), E("So multiply the numerator by the same factor.", `x = ${n} × ${i} = ${n * i}`)]) : D(`Solve for x:  ${n}/${r} = ${n * i}/x`, r * i, [E("Cross-multiply.", `${n}x = ${r} × ${n * i}`), E("Divide.", `x = ${r * n * i} ÷ ${n} = ${r * i}`)]);
		}
	},
	{
		id: "simple-interest",
		title: "Simple interest",
		strand: "ratio-and-proportion",
		grades: [7, 8],
		description: "Use I = P × r × t to find simple interest.",
		generate(e, t) {
			let n = e.int(2, 50) * 100, r = e.pick(t === 1 ? [
				2,
				4,
				5,
				10
			] : [
				1.5,
				2.5,
				3,
				3.5,
				4.5,
				6
			]), i = e.int(1, t === 3 ? 10 : 5), a = _(n * r * i / 100, 2);
			if (t === 3) {
				let e = _(n + a, 2);
				return D(`$${n} is invested at ${r}% simple interest per year for ${i} years. What is the total amount at the end, in dollars?`, e, [E("Interest = P × r × t.", `${n} × ${r / 100} × ${i} = ${M(a)}`), E("Add it to the principal.", `${n} + ${M(a)} = ${M(e)}`)]);
			}
			return D(`Find the simple interest on $${n} at ${r}% per year for ${i} year${i > 1 ? "s" : ""}, in dollars.`, a, [E("Interest = P × r × t (r as a decimal).", `${n} × ${r / 100} × ${i} = ${M(a)}`)]);
		}
	}
];
// ../math-engine/src/questions/topics/fractions.ts
function N(e, t, r = 2) {
	let a = e.int(r, t), o = e.int(1, a - 1);
	for (let t = 0; n(o, a) !== 1 && t < 50; t++) o = e.int(1, a - 1);
	return n(o, a) !== 1 && (o = 1), i(o, a);
}
function P(e, t, n, r = "simplest") {
	return {
		prompt: e,
		answer: r === "improper" ? p(t) : m(t),
		kind: "fraction",
		form: r,
		solution: n,
		hint: "You can type a fraction like 3/4 or a mixed number like 1 1/2."
	};
}
function F(e, t) {
	let n = e.int(1, 4), r = N(e, t);
	return a(i(n), r);
}
var Ue = (e, t, n, r = !1) => `${r ? Pe(t) : Ne(t)} ${e} ${r ? Pe(n) : Ne(n)}`, We = [
	{
		id: "fraction-of-amount",
		title: "Fractions of an amount",
		strand: "fractions",
		grades: [3, 5],
		description: "Find a unit or non-unit fraction of a whole number.",
		generate(e, t) {
			let n = e.int(2, t === 1 ? 5 : 10), r = t === 1 ? 1 : e.int(1, n - 1), i = n * e.int(2, t === 3 ? 15 : 9), a = i / n * r;
			return D(`What is ${r}/${n} of ${i}?`, a, [E(`Find 1/${n} by dividing by ${n}.`, `${i} ÷ ${n} = ${i / n}`), ...r > 1 ? [E(`Multiply by ${r}.`, `${i / n} × ${r} = ${a}`)] : []]);
		}
	},
	{
		id: "equivalent-fractions",
		title: "Equivalent fractions",
		strand: "fractions",
		grades: [3, 4],
		description: "Find a missing numerator or denominator to make equivalent fractions.",
		generate(e, t) {
			let n = N(e, t === 1 ? 6 : 10), r = e.int(2, t === 3 ? 9 : 5);
			return t < 3 || e.chance(.5) ? D(`${n.n}/${n.d} = __/${n.d * r}`, n.n * r, [E(`The denominator was multiplied by ${r} (${n.d} × ${r} = ${n.d * r}).`), E("Multiply the numerator by the same number.", `${n.n} × ${r} = ${n.n * r}`)]) : D(`${n.n}/${n.d} = ${n.n * r}/__`, n.d * r, [E(`The numerator was multiplied by ${r}.`), E("Multiply the denominator by the same number.", `${n.d} × ${r} = ${n.d * r}`)]);
		}
	},
	{
		id: "compare-fractions",
		title: "Comparing fractions",
		strand: "fractions",
		grades: [3, 5],
		description: "Compare fractions with like denominators, like numerators or unlike denominators.",
		generate(e, t) {
			let n, a;
			if (t === 1) {
				let t = e.int(3, 12);
				n = [e.int(1, t - 1), t], a = [e.int(1, t - 1), t];
			} else if (t === 2) {
				let t = e.int(1, 5);
				n = [t, e.int(t + 1, 12)], a = [t, e.int(t + 1, 12)];
			} else {
				let t = N(e, 12), r = N(e, 12), i = 0;
				for (; r.d === t.d && i++ < 20;) r = N(e, 12);
				n = [t.n, t.d], a = [r.n, r.d];
			}
			let o = u(i(n[0], n[1]), i(a[0], a[1])), s = o < 0 ? "<" : o > 0 ? ">" : "=", c = r(n[1], a[1]);
			return O(`Which sign makes this true?  ${n[0]}/${n[1]} __ ${a[0]}/${a[1]}`, s, [
				"<",
				">",
				"="
			], [t === 2 && n[1] !== a[1] ? E("The numerators are the same, so the fraction with the smaller denominator (bigger pieces) is greater.") : E(`Write both with denominator ${c}.`, `${n[0] * (c / n[1])}/${c} and ${a[0] * (c / a[1])}/${c}`), E("Compare.", `${n[0]}/${n[1]} ${s} ${a[0]}/${a[1]}`)]);
		}
	},
	{
		id: "simplify-fractions",
		title: "Simplifying fractions",
		strand: "fractions",
		grades: [4, 6],
		description: "Write fractions in simplest form using the greatest common factor.",
		generate(e, t) {
			let r = N(e, t === 1 ? 6 : 12), i = e.int(2, t === 3 ? 12 : 6), a = r.n * i, o = r.d * i, s = n(a, o);
			return P(`Write ${a}/${o} in simplest form.`, r, [E(`The greatest common factor of ${a} and ${o} is ${s}.`), E("Divide both by it.", `${a} ÷ ${s} = ${a / s},  ${o} ÷ ${s} = ${o / s}`)]);
		}
	},
	{
		id: "mixed-improper",
		title: "Mixed numbers and improper fractions",
		strand: "fractions",
		grades: [4, 5],
		description: "Convert between mixed numbers and improper fractions.",
		generate(e, t) {
			let n = F(e, t === 1 ? 5 : 12), r = Math.floor(n.n / n.d), i = n.n % n.d;
			return t === 1 || t === 3 && e.chance(.5) ? P(`Write ${n.n}/${n.d} as a mixed number.`, n, [E(`${n.n} ÷ ${n.d} = ${r} remainder ${i}.`), E("The remainder goes over the denominator.", m(n))], "mixed") : P(`Write ${m(n)} as an improper fraction.`, n, [E("Multiply the whole number by the denominator and add the numerator.", `${r} × ${n.d} + ${i} = ${n.n}`), E("Keep the denominator.", `${n.n}/${n.d}`)], "improper");
		}
	},
	{
		id: "add-subtract-like-fractions",
		title: "Adding and subtracting fractions with like denominators",
		strand: "fractions",
		grades: [4, 4],
		description: "Add and subtract fractions that share a denominator.",
		generate(e, t) {
			let r = e.int(3, t === 1 ? 8 : 12), a = e.int(1, r - 1), o = e.int(1, t === 3 ? r - 1 : r - a > 1 ? r - a - 1 : 1), s = t >= 2 && e.chance(.5) && a !== o, [c, l] = s ? [Math.max(a, o), Math.min(a, o)] : [a, o], u = s ? c - l : c + l, d = i(u, r);
			return P(`${c}/${r} ${s ? "−" : "+"} ${l}/${r} = ?`, d, [E(`The denominators are the same, so ${s ? "subtract" : "add"} the numerators.`, `${c} ${s ? "−" : "+"} ${l} = ${u}, so ${u}/${r}`), ...n(u, r) > 1 || u >= r ? [E("Simplify.", m(d))] : []], "any");
		}
	},
	{
		id: "add-unlike-fractions",
		title: "Adding fractions with unlike denominators",
		strand: "fractions",
		grades: [5, 6],
		description: "Add fractions and mixed numbers by finding a common denominator.",
		generate(e, t) {
			let n, i;
			if (t === 1) {
				let t = e.int(2, 6), r = e.int(2, 3);
				n = N(e, t, t), i = N(e, t * r, t * r);
			} else if (t === 2) {
				n = N(e, 9), i = N(e, 9);
				let t = 0;
				for (; n.d === i.d && t++ < 20;) i = N(e, 9);
			} else n = F(e, 8), i = F(e, 8);
			let o = a(n, i), s = r(n.d, i.d);
			return P(`${Ue("+", n, i, t === 3)} = ?`, o, [E(`Use the common denominator ${s}.`, `${n.n * (s / n.d)}/${s} + ${i.n * (s / i.d)}/${s}`), E("Add the numerators and simplify.", `${p(o)}${o.n > o.d && o.d !== 1 ? ` = ${m(o)}` : ""}`)]);
		}
	},
	{
		id: "subtract-unlike-fractions",
		title: "Subtracting fractions with unlike denominators",
		strand: "fractions",
		grades: [5, 6],
		description: "Subtract fractions and mixed numbers, regrouping when needed.",
		generate(e, t) {
			let n, s, c = 0;
			do
				t === 3 ? (n = F(e, 8), s = F(e, 8)) : (n = N(e, t === 1 ? 6 : 10), s = N(e, t === 1 ? 6 : 10));
			while ((u(n, s) <= 0 || n.d === s.d) && c++ < 50);
			u(n, s) <= 0 && ([n, s] = [a(s, i(1)), n]);
			let l = o(n, s), d = r(n.d, s.d);
			return P(`${Ue("−", n, s, t === 3)} = ?`, l, [E(`Use the common denominator ${d}.`, `${n.n * (d / n.d)}/${d} − ${s.n * (d / s.d)}/${d}`), E("Subtract the numerators and simplify.", p(l))]);
		}
	},
	{
		id: "multiply-fractions",
		title: "Multiplying fractions",
		strand: "fractions",
		grades: [5, 6],
		description: "Multiply fractions by whole numbers, fractions and mixed numbers.",
		generate(e, t) {
			let n = t === 1 ? i(e.int(2, 12)) : t === 2 ? N(e, 9) : F(e, 5), r = t === 3 ? F(e, 5) : N(e, 9), a = s(n, r);
			return P(`${Ue("×", n, r, t === 3)} = ?`, a, [
				...t === 3 ? [E("Change the mixed numbers to improper fractions.", `${Ne(n)} × ${Ne(r)}`)] : [],
				E("Multiply numerators and denominators.", `(${n.n} × ${r.n}) / (${n.d} × ${r.d}) = ${n.n * r.n}/${n.d * r.d}`),
				E("Simplify.", p(a))
			]);
		}
	},
	{
		id: "divide-fractions",
		title: "Dividing fractions",
		strand: "fractions",
		grades: [5, 7],
		description: "Divide with unit fractions, fractions and mixed numbers.",
		generate(e, t) {
			let n, r;
			t === 1 ? e.chance(.5) ? (n = i(e.int(2, 9)), r = i(1, e.int(2, 8))) : (n = i(1, e.int(2, 8)), r = i(e.int(2, 6))) : t === 2 ? (n = N(e, 9), r = N(e, 9)) : (n = F(e, 6), r = F(e, 6));
			let a = c(n, r);
			return P(`${Ue("÷", n, r, t === 3)} = ?`, a, [E("Multiply by the reciprocal of the divisor.", `${Ne(n)} × ${r.d}/${r.n}`), E("Multiply across and simplify.", p(a))]);
		}
	}
], I = (e, t = 2) => v(e, t), Ge = [
	[
		3,
		4,
		5
	],
	[
		5,
		12,
		13
	],
	[
		8,
		15,
		17
	],
	[
		7,
		24,
		25
	],
	[
		6,
		8,
		10
	],
	[
		9,
		12,
		15
	],
	[
		20,
		21,
		29
	],
	[
		9,
		40,
		41
	]
];
function L(e) {
	let t = (e % 1440 + 1440) % 1440, n = Math.floor(t / 60), r = t % 60, i = n < 12 ? "AM" : "PM";
	return `${n % 12 == 0 ? 12 : n % 12}:${String(r).padStart(2, "0")} ${i}`;
}
var Ke = [
	{
		id: "elapsed-time",
		title: "Telling time and elapsed time",
		strand: "measurement",
		grades: [2, 4],
		description: "Find end times and durations on a 12-hour clock.",
		generate(e, t) {
			let n = e.int(7, 17), r = e.pick(t === 1 ? [0, 30] : [
				0,
				5,
				10,
				15,
				20,
				25,
				30,
				35,
				40,
				45,
				50,
				55
			]), i = n * 60 + r, a = t === 1 ? e.pick([
				30,
				60,
				90,
				120
			]) : e.int(2, t === 2 ? 18 : 40) * 5;
			if (t === 3 && e.chance(.5)) return D(`A film starts at ${L(i)} and ends at ${L(i + a)}. How many minutes long is it?`, a, [E("Count on to the next hour, then whole hours, then the minutes left.", `${Math.floor(a / 60)} h ${a % 60} min = ${a} minutes`)]);
			let o = Math.floor(a / 60), s = a % 60, c = `${o ? `${o} hour${o > 1 ? "s" : ""}` : ""}${o && s ? " " : ""}${s ? `${s} minutes` : ""}`;
			return {
				prompt: `A lesson starts at ${L(i)} and lasts ${c}. What time does it end?`,
				answer: L(i + a),
				kind: "time",
				solution: [E(`Count on ${c} from the start time.`, `${L(i)} + ${c} = ${L(i + a)}`)],
				hint: "Write the time like 4:15 PM."
			};
		}
	},
	{
		id: "unit-conversion",
		title: "Converting units of measure",
		strand: "measurement",
		grades: [4, 6],
		description: "Convert metric and US customary units of length, mass, capacity and time.",
		generate(e, t) {
			let n = e.pick(t === 2 ? [
				{
					from: "ft",
					to: "in",
					f: 12
				},
				{
					from: "yd",
					to: "ft",
					f: 3
				},
				{
					from: "lb",
					to: "oz",
					f: 16
				},
				{
					from: "gal",
					to: "qt",
					f: 4
				},
				{
					from: "hours",
					to: "minutes",
					f: 60
				}
			] : [
				{
					from: "m",
					to: "cm",
					f: 100
				},
				{
					from: "km",
					to: "m",
					f: 1e3
				},
				{
					from: "kg",
					to: "g",
					f: 1e3
				},
				{
					from: "L",
					to: "mL",
					f: 1e3
				},
				{
					from: "cm",
					to: "mm",
					f: 10
				}
			]);
			if (t === 3) {
				let t = _(e.int(11, 99) / 10, 1);
				return D(`${v(t, 2)} ${n.from} = __ ${n.to}`, _(t * n.f, 4), [E(`1 ${n.from} = ${n.f} ${n.to}, so multiply by ${n.f}.`, `${v(t, 2)} × ${n.f} = ${v(t * n.f, 4)}`)]);
			}
			let r = e.int(2, 12);
			return e.chance(.5) ? D(`${r} ${n.from} = __ ${n.to}`, r * n.f, [E(`1 ${n.from} = ${n.f} ${n.to}. Multiply.`, `${r} × ${n.f} = ${r * n.f}`)]) : D(`${r * n.f} ${n.to} = __ ${n.from}`, r, [E(`${n.f} ${n.to} = 1 ${n.from}. Divide.`, `${r * n.f} ÷ ${n.f} = ${r}`)]);
		}
	},
	{
		id: "perimeter",
		title: "Perimeter",
		strand: "geometry",
		grades: [3, 4],
		description: "Find the perimeter of rectangles, squares and polygons, and missing sides.",
		generate(e, t) {
			let n = e.int(3, 20), r = e.int(2, n);
			if (t === 1) return D(`A rectangle is ${n} cm long and ${r} cm wide. What is its perimeter in cm?`, 2 * (n + r), [E("Add all four sides.", `${n} + ${r} + ${n} + ${r} = ${2 * (n + r)}`)]);
			if (t === 2) {
				let t = Array.from({ length: e.int(5, 6) }, () => e.int(2, 15)), n = t.reduce((e, t) => e + t, 0);
				return D(`A ${t.length === 5 ? "pentagon" : "hexagon"} has sides ${t.join(" m, ")} m. What is its perimeter in m?`, n, [E("Add the lengths of all the sides.", `${t.join(" + ")} = ${n}`)]);
			}
			return D(`A rectangle has a perimeter of ${2 * (n + r)} cm and a length of ${n} cm. What is its width in cm?`, r, [E("Half the perimeter is length + width.", `${2 * (n + r)} ÷ 2 = ${n + r}`), E("Subtract the length.", `${n + r} − ${n} = ${r}`)]);
		}
	},
	{
		id: "area-rectangles",
		title: "Area of rectangles and composite shapes",
		strand: "geometry",
		grades: [3, 5],
		description: "Area of rectangles and squares, missing sides and L-shapes.",
		generate(e, t) {
			let n = e.int(3, 15), r = e.int(2, 12);
			if (t === 1) return D(`What is the area of a rectangle ${n} m by ${r} m, in square metres?`, n * r, [E("Area = length × width.", `${n} × ${r} = ${n * r} m²`)]);
			if (t === 2) return D(`A rectangle has an area of ${n * r} cm² and a width of ${r} cm. What is its length in cm?`, n, [E("Divide the area by the width.", `${n * r} ÷ ${r} = ${n}`)]);
			let i = e.int(1, n - 1), a = e.int(1, r - 1), o = n * r - i * a;
			return D(`An L-shaped room is a ${n} m by ${r} m rectangle with a ${i} m by ${a} m rectangle cut out of one corner. What is its area in m²?`, o, [E("Find the big rectangle's area.", `${n} × ${r} = ${n * r}`), E("Subtract the cut-out.", `${n * r} − ${i} × ${a} = ${o}`)]);
		}
	},
	{
		id: "area-triangles-parallelograms",
		title: "Area of triangles, parallelograms and trapezoids",
		strand: "geometry",
		grades: [6, 7],
		description: "Use base and perpendicular height to find areas.",
		generate(e, t) {
			let n = e.int(2, 20), r = e.int(2, 16);
			if (t === 1) return D(`A parallelogram has base ${n} cm and height ${r} cm. What is its area in cm²?`, n * r, [E("Area = base × height.", `${n} × ${r} = ${n * r}`)]);
			if (t === 2) return D(`A triangle has base ${n} cm and height ${r} cm. What is its area in cm²?`, n * r / 2, [E("Area = ½ × base × height.", `½ × ${n} × ${r} = ${I(n * r / 2)}`)]);
			let i = e.int(2, 14), a = (n + i) * r / 2;
			return D(`A trapezoid has parallel sides ${i} cm and ${n} cm and height ${r} cm. What is its area in cm²?`, a, [E("Area = ½ × (a + b) × h.", `½ × (${i} + ${n}) × ${r} = ${I(a)}`)]);
		}
	},
	{
		id: "circles",
		title: "Circumference and area of circles",
		strand: "geometry",
		grades: [7, 8],
		description: "Use π ≈ 3.14 to find circumference and area.",
		generate(e, t) {
			let n = e.int(1, 15), r = 3.14;
			if (t === 1) {
				let e = _(2 * r * n, 4);
				return D(`Use π ≈ 3.14. What is the circumference of a circle with radius ${n} cm?`, e, [E("Circumference = 2πr.", `2 × 3.14 × ${n} = ${I(e)}`)], { tolerance: .01 });
			}
			if (t === 2) {
				let e = _(r * n * n, 4);
				return D(`Use π ≈ 3.14. What is the area of a circle with radius ${n} cm?`, e, [E("Area = πr².", `3.14 × ${n}² = ${I(e)}`)], { tolerance: .01 });
			}
			let i = 2 * n, a = _(r * n * n, 4);
			return D(`Use π ≈ 3.14. A circular rug has a diameter of ${i} ft. What is its area in ft²?`, a, [E("Halve the diameter to get the radius.", `r = ${i} ÷ 2 = ${n}`), E("Area = πr².", `3.14 × ${n}² = ${I(a)}`)], { tolerance: .01 });
		}
	},
	{
		id: "volume",
		title: "Volume of prisms and cylinders",
		strand: "geometry",
		grades: [5, 8],
		description: "Volume of rectangular prisms, cubes and cylinders.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(2, 10), n = e.int(2, 10), r = e.int(2, 10);
				return D(`A box is ${t} cm long, ${n} cm wide and ${r} cm high. What is its volume in cm³?`, t * n * r, [E("Volume = length × width × height.", `${t} × ${n} × ${r} = ${t * n * r}`)]);
			}
			if (t === 2) {
				let t = e.int(2, 10), n = e.int(2, 10), r = e.int(2, 10);
				return D(`A box has a volume of ${t * n * r} cm³. It is ${t} cm long and ${n} cm wide. How high is it in cm?`, r, [E("Divide the volume by the area of the base.", `${t * n * r} ÷ (${t} × ${n}) = ${r}`)]);
			}
			let n = e.int(1, 10), r = e.int(2, 20), i = _(3.14 * n * n * r, 4);
			return D(`Use π ≈ 3.14. What is the volume of a cylinder with radius ${n} cm and height ${r} cm, in cm³?`, i, [E("Volume = πr²h.", `3.14 × ${n}² × ${r} = ${I(i)}`)], { tolerance: .01 });
		}
	},
	{
		id: "pythagorean-theorem",
		title: "Pythagorean theorem",
		strand: "geometry",
		grades: [8, 9],
		description: "Find a missing side of a right triangle.",
		generate(e, t) {
			if (t === 3) {
				let t = e.int(2, 12), n = e.int(2, 12), r = _(Math.sqrt(t * t + n * n), 1);
				return D(`A right triangle has legs ${t} m and ${n} m. Find the hypotenuse to 1 decimal place.`, r, [E("c² = a² + b².", `${t}² + ${n}² = ${t * t + n * n}`), E("Take the square root and round.", `√${t * t + n * n} ≈ ${I(r, 1)}`)], { tolerance: .05 });
			}
			let [n, r, i] = e.pick(Ge), a = e.int(1, 2), [o, s, c] = [
				n * a,
				r * a,
				i * a
			];
			return t === 1 ? D(`A right triangle has legs ${o} cm and ${s} cm. How long is the hypotenuse in cm?`, c, [E("c² = a² + b².", `${o}² + ${s}² = ${o * o + s * s}`), E("Take the square root.", `√${o * o + s * s} = ${c}`)]) : D(`A right triangle has hypotenuse ${c} cm and one leg ${o} cm. How long is the other leg in cm?`, s, [E("b² = c² − a².", `${c}² − ${o}² = ${c * c - o * o}`), E("Take the square root.", `√${c * c - o * o} = ${s}`)]);
		}
	},
	{
		id: "angles",
		title: "Angles",
		strand: "geometry",
		grades: [4, 8],
		description: "Complementary, supplementary and vertical angles, and angles in a triangle.",
		generate(e, t) {
			if (t === 1) {
				let t = e.chance(.5), n = e.int(10, t ? 80 : 170), r = t ? 90 : 180;
				return D(`Two angles are ${t ? "complementary" : "supplementary"}. One is ${n}°. What is the other, in degrees?`, r - n, [E(`${t ? "Complementary" : "Supplementary"} angles add to ${r}°.`, `${r} − ${n} = ${r - n}`)]);
			}
			if (t === 2) {
				let t = e.int(20, 100), n = e.int(20, 160 - t);
				return D(`Two angles of a triangle are ${t}° and ${n}°. What is the third angle, in degrees?`, 180 - t - n, [E("The angles in a triangle add to 180°.", `180 − ${t} − ${n} = ${180 - t - n}`)]);
			}
			let n = e.int(5, 25), r = e.int(2, 4), i = e.int(1, 20), a = r * n + i;
			return D(`Two vertical angles measure (${r}x + ${i})° and ${a}°. What is x?`, n, [E("Vertical angles are equal.", `${r}x + ${i} = ${a}`), E("Solve.", `x = (${a} − ${i}) ÷ ${r} = ${n}`)]);
		}
	},
	{
		id: "distance-midpoint",
		title: "Distance and midpoint",
		strand: "geometry",
		grades: [8, 10],
		description: "Distance between two points and the midpoint of a segment.",
		generate(e, t) {
			let n = e.int(-8, 8), r = e.int(-8, 8);
			if (t === 1) {
				let t = n + 2 * e.int(-5, 5), i = r + 2 * e.int(-5, 5);
				return {
					prompt: `What is the midpoint of (${n}, ${r}) and (${t}, ${i})?`.replace(/-/g, "−"),
					answer: `(${(n + t) / 2}, ${(r + i) / 2})`,
					kind: "pair",
					solution: [E("Average the x-coordinates and the y-coordinates.", `((${w(n)} + ${T(t)}) ÷ 2, (${w(r)} + ${T(i)}) ÷ 2) = (${w((n + t) / 2)}, ${w((r + i) / 2)})`)],
					hint: "Type the point like (3, -2)."
				};
			}
			let [i, a, o] = e.pick(Ge), s = e.chance(.5) ? 1 : -1, c = e.chance(.5) ? 1 : -1;
			return D(`What is the distance between (${n}, ${r}) and (${n + s * i}, ${r + c * a})?`.replace(/-/g, "−"), o, [E("Find the horizontal and vertical changes.", `Δx = ${i}, Δy = ${a}`), E("Use d = √(Δx² + Δy²).", `√(${i * i} + ${a * a}) = ${o}`)]);
		}
	},
	{
		id: "mean-median-mode-range",
		title: "Mean, median, mode and range",
		strand: "statistics-and-probability",
		grades: [6, 7],
		description: "Find measures of centre and spread for a small data set.",
		generate(e, t) {
			let n = t === 1 ? 5 : t === 2 ? 6 : 7, r = Array.from({ length: n }, () => e.int(1, 30));
			t >= 2 && (r[e.int(0, n - 1)] = r[0]);
			let i = e.pick(t === 1 ? [
				"median",
				"range",
				"mean"
			] : [
				"mean",
				"median",
				"mode",
				"range"
			]);
			if (i === "mode") {
				let t = e.shuffle(Array.from({ length: 30 }, (e, t) => t + 1)).slice(0, n - 2), i = t[0];
				r = e.shuffle([
					...t,
					i,
					i
				]);
			}
			if (i === "mean") {
				let t = e.int(8, 25);
				for (let i = 0; i < 50; i++) {
					let i = Array.from({ length: n - 1 }, () => e.int(Math.max(1, t - 8), t + 8)), a = t * n - i.reduce((e, t) => e + t, 0);
					if (a >= 1 && a <= 40) {
						r = e.shuffle([...i, a]);
						break;
					}
				}
			}
			let a = [...r].sort((e, t) => e - t), o = r.reduce((e, t) => e + t, 0), s = r.join(", ");
			if (i === "mean") return D(`Find the mean of: ${s}`, o / r.length, [E("Add the values.", `${r.join(" + ")} = ${o}`), E(`Divide by ${r.length}.`, `${o} ÷ ${r.length} = ${I(o / r.length, 4)}`)]);
			if (i === "range") return D(`Find the range of: ${s}`, a.at(-1) - a[0], [E("Range = largest − smallest.", `${a.at(-1)} − ${a[0]} = ${a.at(-1) - a[0]}`)]);
			if (i === "median") {
				let e = Math.floor(a.length / 2), t = a.length % 2 ? a[e] : (a[e - 1] + a[e]) / 2;
				return D(`Find the median of: ${s}`, t, [E("Order the values.", a.join(", ")), E(a.length % 2 ? "Take the middle value." : "Average the two middle values.", I(t, 4))]);
			}
			let c = /* @__PURE__ */ new Map();
			r.forEach((e) => c.set(e, (c.get(e) ?? 0) + 1));
			let [l, u] = [...c.entries()].sort((e, t) => t[1] - e[1])[0];
			return D(`Find the mode of: ${s}`, l, [E("The mode is the value that appears most often.", `${l} appears ${u} times.`)]);
		}
	},
	{
		id: "probability",
		title: "Probability",
		strand: "statistics-and-probability",
		grades: [7, 8],
		description: "Probability of single events and of independent events, as fractions.",
		generate(e, t) {
			let n = [
				"red",
				"blue",
				"green",
				"yellow"
			], r = n.slice(0, t === 1 ? 2 : 3).map(() => e.int(1, 9)), a = r.reduce((e, t) => e + t, 0), o = e.int(0, r.length - 1), s = r.map((e, t) => `${e} ${n[t]}`).join(", ");
			if (t <= 2) {
				let e = i(r[o], a);
				return {
					prompt: `A bag has ${s} marbles. One marble is picked at random. What is the probability it is ${n[o]}? (Give a fraction in simplest form.)`,
					answer: p(e),
					kind: "fraction",
					form: "simplest",
					solution: [E("Probability = favourable outcomes ÷ total outcomes.", `${r[o]}/${a}`), E("Simplify.", p(e))]
				};
			}
			let c = i(r[o] ** 2, a * a);
			return {
				prompt: `A bag has ${s} marbles. A marble is picked, put back, and a second marble is picked. What is the probability both are ${n[o]}? (Simplest form.)`,
				answer: p(c),
				kind: "fraction",
				form: "simplest",
				solution: [E("The picks are independent, so multiply the probabilities.", `${r[o]}/${a} × ${r[o]}/${a} = ${r[o] ** 2}/${a * a}`), E("Simplify.", p(c))]
			};
		}
	},
	{
		id: "shapes-properties",
		title: "Properties of 2D shapes",
		strand: "geometry",
		grades: [1, 3],
		description: "Count sides and corners of common 2D shapes.",
		generate(e, t) {
			let n = [
				["triangle", 3],
				["square", 4],
				["rectangle", 4],
				["pentagon", 5],
				["hexagon", 6],
				["octagon", 8]
			], r = t === 1 ? n.slice(0, 3) : n, [i, a] = e.pick(r);
			if (t === 3) {
				let [t, r] = e.pick(n);
				return D(`How many sides do a ${i} and a ${t} have altogether?`, a + r, [E(`A ${i} has ${a} sides and a ${t} has ${r}.`, `${a} + ${r} = ${a + r}`)]);
			}
			return D(`How many ${e.chance(.5) ? "corners (vertices)" : "sides"} does a ${i} have?`, a, [E(`A ${i} has ${a} straight sides and ${a} corners.`)]);
		}
	},
	{
		id: "money",
		title: "Money and change",
		strand: "measurement",
		grades: [2, 4],
		description: "Add prices and work out change (any dollar or pound currency).",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(1, 9), n = e.int(1, 9);
				return D(`A pencil costs ${t} dollars and a ruler costs ${n} dollars. How many dollars do they cost together?`, t + n, [E("Add the prices.", `${t} + ${n} = ${t + n}`)]);
			}
			let n = t === 2 ? e.int(1, 19) * 5 : e.int(101, 999), r = t === 2 ? 100 : Math.ceil(n / 500) * 500, i = r - n, a = (e) => `$${(e / 100).toFixed(2)}`;
			return D(`Something costs ${a(n)}. You pay with ${a(r)}. How much change do you get, in dollars?`, _(i / 100, 2), [E("Subtract the cost from the amount paid.", `${a(r)} − ${a(n)} = ${a(i)}`)], { accept: [a(i)] });
		}
	}
], qe = [
	"ones",
	"tens",
	"hundreds",
	"thousands",
	"ten thousands",
	"hundred thousands"
], Je = [
	{
		id: "count-on",
		title: "Counting on and back",
		strand: "counting-and-place-value",
		grades: [0, 1],
		description: "Say the number that comes just after or just before, and count on in ones.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(1, 19);
				return D(`What number comes just after ${t}?`, t + 1, [E(`Count on one from ${t}.`, `${t}, ${t + 1}`)]);
			}
			if (t === 2) {
				let t = e.int(2, 30);
				return D(`What number comes just before ${t}?`, t - 1, [E(`Count back one from ${t}.`, `${t}, ${t - 1}`)]);
			}
			let n = e.int(10, 90), r = e.int(2, 5), i = Array.from({ length: r }, (e, t) => n + t + 1);
			return D(`Start at ${n} and count on ${r}. Where do you stop?`, n + r, [E(`Count on ${r} from ${n}.`, i.join(", "))]);
		}
	},
	{
		id: "compare-numbers",
		title: "Comparing numbers",
		strand: "counting-and-place-value",
		grades: [0, 2],
		description: "Compare two whole numbers using <, > or =.",
		generate(e, t) {
			let n = t === 1 ? 10 : t === 2 ? 100 : 1e3, r = e.int(0, n), i = e.chance(.15) ? r : e.int(0, n);
			if (t >= 2 && r >= 10 && e.chance(.4)) {
				let e = Number(String(r).split("").reverse().join(""));
				e <= n && (i = e);
			}
			let a = Fe(r, i);
			return O(`Which sign makes this true?  ${r} __ ${i}`, a, [
				"<",
				">",
				"="
			], [E(r === i ? "Both numbers are the same." : `Compare the digits from the left. ${Math.max(r, i)} is greater than ${Math.min(r, i)}.`, `${r} ${a} ${i}`)], { hint: "The open side of < or > faces the bigger number." });
		}
	},
	{
		id: "add-within-10",
		title: "Adding within 10",
		strand: "addition-and-subtraction",
		grades: [0, 1],
		description: "Add two numbers with a total of 10 or less, including missing addends.",
		generate(e, t) {
			if (t === 3) {
				let t = e.int(4, 10), n = e.int(0, t);
				return D(`${n} + __ = ${t}`, t - n, [E(`Count on from ${n} to ${t}.`, `${t} − ${n} = ${t - n}`)]);
			}
			let n = e.int(t === 1 ? 2 : 6, t === 1 ? 5 : 10), r = e.int(0, n);
			return D(`${r} + ${n - r} = ?`, n, [E(`Start at ${r} and count on ${n - r}.`, `${r} + ${n - r} = ${n}`)]);
		}
	},
	{
		id: "add-within-20",
		title: "Adding within 20",
		strand: "addition-and-subtraction",
		grades: [1, 2],
		description: "Addition facts to 20, using make-ten and missing addends.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(10, 15), n = e.int(1, 19 - t);
				return D(`${t} + ${n} = ?`, t + n, [E("Add the ones; the ten stays the same.", `${t} + ${n} = ${t + n}`)]);
			}
			if (t === 2) {
				let t = e.int(5, 9), n = e.int(11 - t, 9), r = 10 - t;
				return D(`${t} + ${n} = ?`, t + n, [E(`Make a ten: split ${n} into ${r} and ${n - r}.`, `${t} + ${r} = 10`), E("Add what is left.", `10 + ${n - r} = ${t + n}`)]);
			}
			let n = e.int(11, 18), r = e.int(n - 9, 9);
			return D(`__ + ${r} = ${n}`, n - r, [E("Think: what plus the known number makes the total?", `${n} − ${r} = ${n - r}`)]);
		}
	},
	{
		id: "subtract-within-20",
		title: "Subtracting within 20",
		strand: "addition-and-subtraction",
		grades: [1, 2],
		description: "Subtraction facts to 20, counting back and using known facts.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(3, 10), n = e.int(0, t);
				return D(`${t} − ${n} = ?`, t - n, [E(`Count back ${n} from ${t}.`, `${t} − ${n} = ${t - n}`)]);
			}
			if (t === 2) {
				let t = e.int(11, 18), n = e.int(t - 9, 9);
				return D(`${t} − ${n} = ?`, t - n, [E(`Subtract back to 10 first: ${t} − ${t - 10} = 10.`), E(`Then take away the rest: 10 − ${n - (t - 10)} = ${t - n}.`, `${t} − ${n} = ${t - n}`)]);
			}
			let n = e.int(11, 20), r = e.int(2, 9);
			return D(`${n} − __ = ${n - r}`, r, [E("Find the difference between the two numbers.", `${n} − ${n - r} = ${r}`)]);
		}
	},
	{
		id: "add-two-digit",
		title: "Adding two-digit numbers",
		strand: "addition-and-subtraction",
		grades: [2, 3],
		description: "Add two-digit numbers with and without regrouping.",
		generate(e, t) {
			let n, r;
			if (t === 1) {
				let t = e.int(1, 7), i = e.int(1, 8 - t), a = e.int(0, 8), o = e.int(0, 9 - a);
				n = t * 10 + a, r = i * 10 + o;
			} else if (t === 2) {
				let t = e.int(2, 9), i = e.int(10 - t, 9), a = e.int(1, 6), o = e.int(1, 8 - a);
				n = a * 10 + t, r = o * 10 + i;
			} else n = e.int(45, 99), r = e.int(101 - n, 99);
			let i = n % 10 + r % 10;
			return D(`${n} + ${r} = ?`, n + r, [
				E("Add the ones.", `${n % 10} + ${r % 10} = ${i}${i >= 10 ? " (regroup 10 ones as 1 ten)" : ""}`),
				E("Add the tens.", `${Math.floor(n / 10) * 10} + ${Math.floor(r / 10) * 10}${i >= 10 ? " + 10" : ""} = ${n + r - i % 10}`),
				E("Put them together.", `${n} + ${r} = ${n + r}`)
			]);
		}
	},
	{
		id: "subtract-two-digit",
		title: "Subtracting two-digit numbers",
		strand: "addition-and-subtraction",
		grades: [2, 3],
		description: "Subtract two-digit numbers with and without regrouping.",
		generate(e, t) {
			let n, r;
			if (t === 1) {
				let t = e.int(3, 9), i = e.int(1, t - 1), a = e.int(3, 9), o = e.int(0, a);
				n = t * 10 + a, r = i * 10 + o;
			} else if (t === 2) {
				let t = e.int(3, 9), i = e.int(1, t - 1), a = e.int(0, 7), o = e.int(a + 1, 9);
				n = t * 10 + a, r = i * 10 + o;
			} else n = e.pick([
				100,
				100,
				90,
				80,
				70
			]), r = e.int(11, n - 11);
			let i = n % 10 < r % 10;
			return D(`${n} − ${r} = ?`, n - r, [
				i ? E(`You cannot take ${r % 10} ones from ${n % 10} ones, so regroup 1 ten as 10 ones.`, `${n} = ${Math.floor(n / 10) - 1} tens and ${n % 10 + 10} ones`) : E("Subtract the ones, then the tens."),
				E("Subtract.", `${n} − ${r} = ${n - r}`),
				E("Check by adding back.", `${n - r} + ${r} = ${n}`)
			]);
		}
	},
	{
		id: "add-subtract-three-digit",
		title: "Adding and subtracting within 1,000",
		strand: "addition-and-subtraction",
		grades: [3, 4],
		description: "Column addition and subtraction of three-digit numbers, including regrouping across zero.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(100, 599), n = e.int(100, 999 - t);
				return D(`${t} + ${n} = ?`, t + n, [E("Line up the digits by place value and add ones, tens, then hundreds, regrouping when a column makes 10 or more.", `${t} + ${n} = ${t + n}`)]);
			}
			if (t === 2) {
				let t = e.int(300, 999), n = e.int(101, t - 50);
				return D(`${t} − ${n} = ?`, t - n, [E("Line up the digits and subtract ones, tens, then hundreds, regrouping when needed.", `${t} − ${n} = ${t - n}`), E("Check by adding.", `${t - n} + ${n} = ${t}`)]);
			}
			let n = e.int(2, 9) * 100 + e.int(0, 9), r = e.int(101, n - 1);
			return D(`${n} − ${r} = ?`, n - r, [
				r % 100 > n % 100 ? E(`The tens digit of ${n} is 0, so regroup from the hundreds first (1 hundred = 10 tens), then from the tens if needed.`) : E("Line up the digits by place value and subtract each column."),
				E("Subtract column by column.", `${n} − ${r} = ${n - r}`),
				E("Check by adding.", `${n - r} + ${r} = ${n}`)
			]);
		}
	},
	{
		id: "place-value",
		title: "Place value",
		strand: "counting-and-place-value",
		grades: [1, 4],
		description: "Name the value of a digit in numbers up to the hundred thousands.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(11, 99), n = e.chance(.5);
				return D(`How many ${n ? "tens" : "ones"} are in the number ${t}? (Count only the digit in that place.)`, n ? Math.floor(t / 10) : t % 10, [E(`${t} = ${Math.floor(t / 10)} tens and ${t % 10} ones.`)]);
			}
			let n = t === 2 ? e.int(3, 4) : e.int(5, 6), r = e.int(10 ** (n - 1), 10 ** n - 1), i = e.int(1, n - 1), a = Math.floor(r / 10 ** i) % 10;
			a === 0 && (a = e.int(1, 9), r += a * 10 ** i);
			let o = a * 10 ** i;
			return D(`What is the value of the digit ${a} in ${g(r)}?`, o, [E(`The ${a} is in the ${qe[i]} place.`), E(`Its value is ${a} × ${g(10 ** i)}.`, g(o))], { hint: "Find which place the digit is in: ones, tens, hundreds…" });
		}
	},
	{
		id: "rounding",
		title: "Rounding whole numbers",
		strand: "counting-and-place-value",
		grades: [3, 4],
		description: "Round to the nearest 10, 100 or 1,000.",
		generate(e, t) {
			let n = t === 1 ? 10 : t === 2 ? 100 : 1e3, r = e.int(n + 1, n * 100 - 1), i = Math.floor(r / n + .5) * n, a = r % n;
			return D(`Round ${g(r)} to the nearest ${g(n)}.`, i, [E(`Look at the digit after the ${g(n)}s place: the remainder is ${a}.`), E(a >= n / 2 ? `${a} is ${n / 2} or more, so round up.` : `${a} is less than ${n / 2}, so round down.`, g(i))]);
		}
	},
	{
		id: "number-patterns",
		title: "Number patterns",
		strand: "functions-and-sequences",
		grades: [1, 4],
		description: "Find the next number in counting, skip-counting and growing patterns.",
		generate(e, t) {
			if (t === 3) {
				let t = e.int(1, 4), n = e.pick([2, 3]), r = [
					t,
					t * n,
					t * n ** 2,
					t * n ** 3
				];
				return D(`What comes next?  ${r.join(", ")}, __`, t * n ** 4, [E(`Each number is ${n} times the one before.`, `${r[3]} × ${n} = ${t * n ** 4}`)]);
			}
			let n = t === 1 ? e.pick([
				2,
				5,
				10
			]) : e.pick([
				3,
				4,
				6,
				7,
				9,
				11,
				25
			]), r = t === 2 && e.chance(.5), i = r ? e.int(n * 5, n * 5 + 60) : e.int(0, 40), a = Array.from({ length: 4 }, (e, t) => r ? i - t * n : i + t * n), o = r ? i - 4 * n : i + 4 * n;
			return D(`What comes next?  ${a.join(", ")}, __`, o, [E(`The pattern ${r ? "subtracts" : "adds"} ${n} each time.`, `${a[3]} ${r ? "−" : "+"} ${n} = ${o}`)]);
		}
	},
	{
		id: "multiplication-facts",
		title: "Multiplication facts",
		strand: "multiplication-and-division",
		grades: [3, 4],
		description: "Times tables to 12 × 12, including missing factors.",
		generate(e, t) {
			let n = t === 1 ? 5 : t === 2 ? 10 : 12, r = e.int(t === 1 ? 0 : 2, n), i = e.int(t === 1 ? 1 : 2, t === 1 ? 10 : n);
			return t === 3 && e.chance(.5) ? D(`__ × ${i} = ${r * i}`, r, [E(`Think of the ${i} times table, or divide.`, `${r * i} ÷ ${i} = ${r}`)]) : D(`${r} × ${i} = ?`, r * i, [E(`${r} groups of ${i}.`, `${r} × ${i} = ${r * i}`)]);
		}
	},
	{
		id: "division-facts",
		title: "Division facts",
		strand: "multiplication-and-division",
		grades: [3, 4],
		description: "Division facts related to the times tables to 12.",
		generate(e, t) {
			let n = t === 1 ? 5 : t === 2 ? 10 : 12, r = e.int(2, n), i = e.int(t === 1 ? 1 : 2, n), a = r * i;
			return D(`${a} ÷ ${r} = ?`, i, [E(`Ask: ${r} times what makes ${a}?`, `${r} × ${i} = ${a}, so ${a} ÷ ${r} = ${i}`)]);
		}
	},
	{
		id: "multiply-multi-digit",
		title: "Multi-digit multiplication",
		strand: "multiplication-and-division",
		grades: [4, 5],
		description: "Multiply up to three-digit by two-digit numbers using place value.",
		generate(e, t) {
			let n = t === 1 ? e.int(12, 99) : e.int(102, 999), r = t === 3 ? e.int(12, 99) : e.int(2, 9);
			if (r < 10) {
				let e = String(n).split("").map((e, t, n) => Number(e) * 10 ** (n.length - 1 - t)).filter((e) => e > 0);
				return D(`${g(n)} × ${r} = ?`, n * r, [E("Split the bigger number by place value and multiply each part.", e.map((e) => `${e} × ${r} = ${e * r}`).join(",  ")), E("Add the parts.", `${e.map((e) => e * r).join(" + ")} = ${g(n * r)}`)]);
			}
			let i = Math.floor(r / 10) * 10, a = r % 10;
			return D(`${g(n)} × ${r} = ?`, n * r, [
				E(`Split ${r} into ${i} and ${a}.`),
				E("Multiply by each part.", `${n} × ${i} = ${g(n * i)},  ${n} × ${a} = ${g(n * a)}`),
				E("Add.", `${g(n * i)} + ${g(n * a)} = ${g(n * r)}`)
			]);
		}
	},
	{
		id: "long-division",
		title: "Long division",
		strand: "multiplication-and-division",
		grades: [4, 6],
		description: "Divide up to four-digit numbers, with remainders written as R.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(2, 9), n = e.int(11, 99 / t > 11 ? Math.floor(99 / t) : 12);
				return D(`${t * n} ÷ ${t} = ?`, n, [E("Divide the tens, then the ones.", `${t} × ${n} = ${t * n}`)]);
			}
			if (t === 2) {
				let t = e.int(3, 9), n = e.int(21, 199), r = e.int(1, t - 1), i = t * n + r;
				return {
					prompt: `${i} ÷ ${t} = ?  (Write the remainder as R, e.g. 12 R 3.)`,
					answer: `${n} R ${r}`,
					kind: "text",
					accept: [
						`${n}r${r}`,
						`${n} remainder ${r}`,
						`${n} rem ${r}`,
						`${n} r. ${r}`
					],
					solution: [
						E(`How many times does ${t} go into ${i}?`, `${t} × ${n} = ${t * n}`),
						E("The amount left over is the remainder.", `${i} − ${t * n} = ${r}`),
						E("Answer.", `${n} R ${r}`)
					]
				};
			}
			let n = e.int(12, 48), r = e.int(21, 199);
			return D(`${g(n * r)} ÷ ${n} = ?`, r, [E("Estimate how many times the divisor fits into the first digits, multiply, subtract, then bring down the next digit."), E("Check by multiplying.", `${n} × ${r} = ${g(n * r)}`)]);
		}
	},
	{
		id: "order-of-operations",
		title: "Order of operations",
		strand: "algebra",
		grades: [5, 7],
		description: "Brackets, exponents, multiplication and division, then addition and subtraction.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(2, 20), n = e.int(2, 9), r = e.int(2, 9);
				return D(`${t} + ${n} × ${r} = ?`, t + n * r, [E("Multiply before adding.", `${n} × ${r} = ${n * r}`), E("Then add.", `${t} + ${n * r} = ${t + n * r}`)]);
			}
			if (t === 2) {
				let t = e.int(2, 12), n = e.int(2, 12), r = e.int(2, 6), i = e.int(1, (t + n) * r - 1), a = (t + n) * r - i;
				return D(`(${t} + ${n}) × ${r} − ${i} = ?`, a, [
					E("Brackets first.", `${t} + ${n} = ${t + n}`),
					E("Then multiply.", `${t + n} × ${r} = ${(t + n) * r}`),
					E("Then subtract.", `${(t + n) * r} − ${i} = ${a}`)
				]);
			}
			let n = e.int(2, 6), r = e.int(1, n - 1), i = e.int(2, 5), a = e.int(1, 30), o = a + i * (n - r) ** 2;
			return D(`${a} + ${i} × (${n} − ${r})² = ?`, o, [
				E("Brackets first.", `${n} − ${r} = ${n - r}`),
				E("Then the exponent.", `${n - r}² = ${(n - r) ** 2}`),
				E("Then multiply.", `${i} × ${(n - r) ** 2} = ${i * (n - r) ** 2}`),
				E("Then add.", `${a} + ${i * (n - r) ** 2} = ${o}`)
			]);
		}
	},
	{
		id: "factors-multiples",
		title: "Factors and multiples",
		strand: "number-theory",
		grades: [4, 6],
		description: "Multiples, greatest common factor and least common multiple.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(3, 9), n = e.chance(.5) ? t * e.int(3, 12) : t * e.int(3, 12) + e.int(1, t - 1), r = n % t === 0;
				return O(`Is ${n} a multiple of ${t}?`, r ? "Yes" : "No", ["Yes", "No"], [E(r ? `${t} × ${n / t} = ${n}, so yes.` : `${n} ÷ ${t} leaves a remainder of ${n % t}, so no.`)]);
			}
			let i = e.int(2, 9), a = e.int(2, 9), o = e.int(2, 9);
			for (; n(a, o) !== 1 || a === o;) a = e.int(2, 9), o = e.int(2, 9);
			let s = i * a, c = i * o;
			if (t === 2) return D(`What is the greatest common factor (GCF) of ${s} and ${c}?`, i, [E(`List factors or use primes: ${s} = ${i} × ${a}, ${c} = ${i} × ${o}.`), E(`${a} and ${o} share no factor, so the GCF is ${i}.`)]);
			let l = r(s, c);
			return D(`What is the least common multiple (LCM) of ${s} and ${c}?`, l, [E(`GCF(${s}, ${c}) = ${i}.`), E("LCM = product ÷ GCF.", `${s} × ${c} ÷ ${i} = ${l}`)]);
		}
	},
	{
		id: "prime-numbers",
		title: "Prime and composite numbers",
		strand: "number-theory",
		grades: [4, 6],
		description: "Recognise primes and find prime factors.",
		generate(e, t) {
			let n = (e) => {
				if (e < 2) return !1;
				for (let t = 2; t * t <= e; t++) if (e % t === 0) return !1;
				return !0;
			};
			if (t <= 2) {
				let r = e.int(t === 1 ? 2 : 30, t === 1 ? 30 : 100), i = n(r), a = 0;
				for (let e = 2; e * e <= r; e++) if (r % e === 0) {
					a = e;
					break;
				}
				return O(`Is ${r} prime or composite?`, i ? "Prime" : "Composite", ["Prime", "Composite"], [E(i ? `${r} has exactly two factors, 1 and itself, so it is prime.` : `${r} = ${a} × ${r / a}, so it has more than two factors: composite.`)]);
			}
			let r = [
				2,
				3,
				5,
				7,
				11,
				13
			], i = 1, a = [], o = e.int(3, 4);
			for (let t = 0; t < o; t++) {
				let t = e.pick(r);
				a.push(t), i *= t;
			}
			let s = Math.max(...a);
			return D(`What is the largest prime factor of ${g(i)}?`, s, [E("Divide by primes until only primes are left.", `${g(i)} = ${a.sort((e, t) => e - t).join(" × ")}`), E(`The largest is ${s}.`)]);
		}
	},
	{
		id: "integers",
		title: "Operations with negative numbers",
		strand: "number-theory",
		grades: [6, 7],
		description: "Add, subtract, multiply and divide positive and negative integers.",
		generate(e, t) {
			let n = e.nonZero(-20, 20), r = e.nonZero(-20, 20);
			if (t === 1) return D(`${w(n)} + ${r < 0 ? `(${w(r)})` : w(r)} = ?`, n + r, [E(n * r < 0 ? "The signs are different: subtract the sizes and keep the sign of the larger one." : "The signs are the same: add the sizes and keep the sign.", `${w(n + r)}`)]);
			if (t === 2) return D(`${w(n)} − ${r < 0 ? `(${w(r)})` : w(r)} = ?`, n - r, [E("Subtracting a number is the same as adding its opposite.", `${w(n)} + ${-r < 0 ? `(${w(-r)})` : w(-r)} = ${w(n - r)}`)]);
			let i = e.nonZero(-12, 12), a = e.nonZero(-12, 12);
			return e.chance(.5) ? D(`${w(i)} × ${a < 0 ? `(${w(a)})` : w(a)} = ?`, i * a, [E(i * a > 0 ? "Same signs give a positive product." : "Different signs give a negative product.", w(i * a))]) : D(`${w(i * a)} ÷ ${a < 0 ? `(${w(a)})` : w(a)} = ?`, i, [E(i > 0 ? "Same signs give a positive quotient." : "Different signs give a negative quotient.", w(i))]);
		}
	},
	{
		id: "exponents",
		title: "Exponents and powers",
		strand: "number-theory",
		grades: [6, 8],
		description: "Evaluate powers and use the laws of exponents.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(2, 12), n = t <= 5 ? e.int(2, 3) : 2;
				return D(`Evaluate ${t}${n === 2 ? "²" : "³"}.`, t ** n, [E(`Multiply ${t} by itself ${n} times.`, `${Array(n).fill(t).join(" × ")} = ${t ** n}`)]);
			}
			if (t === 2) {
				let t = e.pick([
					2,
					3,
					10
				]), n = t === 10 ? e.int(3, 6) : t === 2 ? e.int(4, 8) : e.int(3, 5);
				return D(`Evaluate ${t}^${n}.`, t ** n, [E(`Multiply ${n} copies of ${t}.`, `${t}^${n} = ${g(t ** n)}`)]);
			}
			let n = e.int(2, 9), r = e.int(2, 9), i = e.int(0, 2);
			if (i === 0) return D(`x^${n} × x^${r} = x^n. What is n?`, n + r, [E("When multiplying powers with the same base, add the exponents.", `${n} + ${r} = ${n + r}`)]);
			if (i === 1) {
				let e = n + r;
				return D(`x^${e} ÷ x^${r} = x^n. What is n?`, n, [E("When dividing powers with the same base, subtract the exponents.", `${e} − ${r} = ${n}`)]);
			}
			return D(`(x^${n})^${r} = x^n. What is n?`, n * r, [E("A power of a power: multiply the exponents.", `${n} × ${r} = ${n * r}`)]);
		}
	},
	{
		id: "square-roots",
		title: "Square and cube roots",
		strand: "number-theory",
		grades: [7, 8],
		description: "Roots of perfect squares and cubes, and estimating roots.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(2, 15);
				return D(`√${t * t} = ?`, t, [E(`Which number times itself makes ${t * t}?`, `${t} × ${t} = ${t * t}`)]);
			}
			if (t === 2) {
				let t = e.int(2, 10);
				return D(`∛${t ** 3} = ?`, t, [E(`Which number used three times as a factor makes ${t ** 3}?`, `${t} × ${t} × ${t} = ${t ** 3}`)]);
			}
			let n = e.int(3, 11), r = e.int(n * n + 1, (n + 1) * (n + 1) - 1), i = [
				`${n - 1} and ${n}`,
				`${n} and ${n + 1}`,
				`${n + 1} and ${n + 2}`
			];
			return O(`√${r} is between which two whole numbers?`, `${n} and ${n + 1}`, i, [E("Find the perfect squares on either side.", `${n}² = ${n * n} < ${r} < ${(n + 1) ** 2} = ${n + 1}²`)]);
		}
	},
	{
		id: "scientific-notation",
		title: "Scientific notation",
		strand: "number-theory",
		grades: [8, 9],
		description: "Write very large and very small numbers as a × 10ⁿ and calculate with them.",
		generate(e, t) {
			if (t === 1) {
				let t = e.int(11, 99), n = e.int(2, 6), r = t * 10 ** n, i = n + 1;
				return D(`Write ${g(r)} in scientific notation as ${t / 10} × 10^n. What is n?`, i, [E(`Move the decimal point ${i} places to the left to get a number between 1 and 10.`, `${g(r)} = ${t / 10} × 10^${i}`)]);
			}
			if (t === 2) {
				let t = e.int(11, 99), n = e.int(2, 5), r = `0.${"0".repeat(n - 1)}${t}`, i = -n;
				return D(`Write ${r} in scientific notation as ${t / 10} × 10^n. What is n?`, i, [E(`Move the decimal point ${n} places to the right, so the exponent is negative.`, `${r} = ${t / 10} × 10^${i}`)]);
			}
			let n = e.int(1, 4), r = e.int(1, 2), i = e.int(2, 8), a = e.int(2, 8);
			return D(`(${n} × 10^${i}) × (${r} × 10^${a}) = ${n * r} × 10^n. What is n?`, i + a, [E("Multiply the numbers and add the exponents.", `${n} × ${r} = ${n * r},  10^${i} × 10^${a} = 10^${i + a}`)]);
		}
	},
	...We,
	...He,
	...Ke,
	...Ve,
	...Re
].sort((e, t) => e.grades[0] - t.grades[0] || e.grades[1] - t.grades[1]), Ye = new Map(Je.map((e) => [e.id, e])), Xe = class extends Error {
	name = "UnknownTopicError";
};
function Ze(e) {
	let t = Ye.get(e);
	if (!t) throw new Xe(`Unknown topic "${e}". See TOPICS for the list.`);
	return t;
}
function Qe(e) {
	return Ye.has(e);
}
function $e(e, t = {}) {
	return Je.filter((n) => {
		let r = e >= n.grades[0] && e <= n.grades[1], i = t.includeReview && n.grades[1] === e - 1;
		return (r || i) && (!t.strand || n.strand === t.strand);
	});
}
function et(e, t) {
	let n = Ze(e), r = t.difficulty ?? 2, i = t.seed >>> 0;
	return {
		...n.generate(Ae(i), r),
		id: `${n.id}:${r}:${i}`,
		topic: n.id,
		difficulty: r,
		seed: i
	};
}
function tt(e) {
	let { topics: t, count: n } = e;
	if (t.length === 0) throw new Xe("Choose at least one topic");
	if (!Number.isInteger(n) || n < 1 || n > 200) throw RangeError("count must be between 1 and 200");
	t.forEach(Ze);
	let r = typeof e.seed == "string" ? C(e.seed) : e.seed >>> 0, i = /* @__PURE__ */ new Set(), a = [];
	for (let o = 0; o < n; o++) {
		let s = t[o % t.length], c = e.difficulty === "mixed" || e.difficulty === void 0 ? e.difficulty === "mixed" ? 1 + Math.floor(o * 3 / n) : 2 : e.difficulty, l = et(s, {
			seed: je(r, o),
			difficulty: c
		});
		for (let e = 1; i.has(l.prompt) && e < 25; e++) l = et(s, {
			seed: je(r, o + e * 1e3),
			difficulty: c
		});
		i.add(l.prompt), a.push(l);
	}
	return a;
}
// src/base.ts
var nt = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function rt(e) {
	return String(e ?? "").replace(/[&<>"']/g, (e) => nt[e]);
}
var it = class {
	value;
	constructor(e) {
		this.value = e;
	}
}, at = (e) => new it(e);
function R(e, ...t) {
	let n = e[0] ?? "";
	return t.forEach((t, r) => {
		t instanceof it ? n += t.value : n += Array.isArray(t) ? t.map((e) => e instanceof it ? e.value : rt(e)).join("") : rt(t), n += e[r + 1] ?? "";
	}), new it(n);
}
var ot = "https://taleemsquare.com/";
function st(e) {
	let t = new URL(ot);
	return t.searchParams.set("utm_source", "widget"), t.searchParams.set("utm_medium", "referral"), t.searchParams.set("utm_campaign", "opensource_widgets"), t.searchParams.set("utm_content", e), t.toString();
}
var ct = "\n:host { --ts-accent: #2563eb; --ts-accent-ink: #ffffff; --ts-ink: #132a46; --ts-muted: #52627a; --ts-surface: #ffffff; --ts-soft: #f1f5f9; --ts-line: #d8e0ea; --ts-good: #15803d; --ts-bad: #b91c1c; --ts-radius: 12px; --ts-font: system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;\n  display: block; font-family: var(--ts-font); color: var(--ts-ink); max-width: 100%; }\n:host([theme=\"dark\"]) { --ts-ink: #e8eef7; --ts-muted: #a3b2c7; --ts-surface: #0f1b2d; --ts-soft: #17263d; --ts-line: #2a3c58; --ts-good: #4ade80; --ts-bad: #f87171; }\n:host([hidden]) { display: none; }\n* { box-sizing: border-box; }\n.card { background: var(--ts-surface); border: 1px solid var(--ts-line); border-radius: var(--ts-radius); padding: 20px; }\nh2 { font-size: 1.15rem; margin: 0 0 4px; line-height: 1.3; }\n.sub { color: var(--ts-muted); font-size: .9rem; margin: 0 0 16px; }\nlabel { font-size: .85rem; font-weight: 600; display: block; margin-bottom: 4px; }\ninput, select { font: inherit; color: var(--ts-ink); background: var(--ts-surface); border: 1px solid var(--ts-line); border-radius: 8px; padding: 10px 12px; min-height: 44px; width: 100%; }\ninput:focus-visible, select:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid var(--ts-accent); outline-offset: 2px; }\n.row { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); align-items: end; }\nbutton { font: inherit; font-weight: 600; min-height: 44px; padding: 10px 18px; border-radius: 999px; border: 1px solid transparent; cursor: pointer; background: var(--ts-accent); color: var(--ts-accent-ink); transition: transform .12s ease, filter .12s ease; }\nbutton:hover { transform: translateY(-1px); filter: brightness(1.05); }\nbutton:active { transform: translateY(1px); }\nbutton.ghost { background: transparent; color: var(--ts-ink); border-color: var(--ts-line); }\nbutton[disabled] { opacity: .5; cursor: not-allowed; transform: none; }\n.actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }\n.result { margin-top: 16px; padding: 14px 16px; background: var(--ts-soft); border-radius: 10px; }\n.big { font-size: 1.6rem; font-weight: 700; }\n.steps { margin: 10px 0 0; padding-left: 1.2em; } .steps li { margin: 4px 0; }\n.math { font-family: ui-monospace, \"SF Mono\", Menlo, monospace; background: var(--ts-surface); border: 1px solid var(--ts-line); padding: 1px 6px; border-radius: 6px; display: inline-block; margin-top: 2px; }\n.good { color: var(--ts-good); font-weight: 700; } .bad { color: var(--ts-bad); font-weight: 700; }\n.error { color: var(--ts-bad); font-size: .9rem; margin-top: 8px; }\n.choices { display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); }\n.choices button { background: var(--ts-surface); color: var(--ts-ink); border-color: var(--ts-line); border-radius: 10px; text-align: left; }\n.choices button[aria-pressed=\"true\"] { border-color: var(--ts-accent); box-shadow: inset 0 0 0 2px var(--ts-accent); }\n.progress { height: 6px; background: var(--ts-soft); border-radius: 99px; overflow: hidden; margin: 8px 0 14px; }\n.progress > span { display: block; height: 100%; background: var(--ts-accent); transition: width .3s ease; }\n.meta { display: flex; justify-content: space-between; color: var(--ts-muted); font-size: .85rem; }\n.prompt { font-size: 1.15rem; font-weight: 600; margin: 4px 0 14px; line-height: 1.45; white-space: pre-wrap; }\ntable { border-collapse: collapse; width: 100%; font-size: .9rem; } th, td { border-bottom: 1px solid var(--ts-line); padding: 6px 8px; text-align: left; }\n.attribution { margin-top: 14px; font-size: .78rem; color: var(--ts-muted); text-align: right; }\n.attribution a { color: inherit; }\n.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }\n@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }\n", z = class extends HTMLElement {
	static widgetName = "widget";
	static get observedAttributes() {
		return [
			"accent",
			"theme",
			"attribution"
		];
	}
	root;
	connected = !1;
	constructor() {
		super(), this.root = this.attachShadow({ mode: "open" });
	}
	connectedCallback() {
		this.connected = !0, this.applyTheme(), this.render();
	}
	attributeChangedCallback() {
		this.connected && (this.applyTheme(), this.render());
	}
	applyTheme() {
		let e = this.getAttribute("accent");
		e && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e) && this.style.setProperty("--ts-accent", e);
	}
	attr(e, t) {
		return this.getAttribute(e) ?? t;
	}
	intAttr(e, t, n, r) {
		let i = Number.parseInt(this.getAttribute(e) ?? "", 10);
		return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
	}
	footer() {
		return this.getAttribute("attribution") === "off" ? at("") : R`<p class="attribution">Free learning tools by <a href="${st(this.constructor.widgetName)}" target="_blank" rel="nofollow noopener">TaleemSquare</a></p>`;
	}
	paint(e, t = "") {
		this.root.innerHTML = `<style>${ct}${t}</style>${e.value}`;
	}
	$(e) {
		return this.root.querySelector(e);
	}
	$$(e) {
		return [...this.root.querySelectorAll(e)];
	}
};
function B(e, t) {
	typeof customElements < "u" && !customElements.get(e) && customElements.define(e, t);
}
function lt(e, t, n) {
	let r = URL.createObjectURL(new Blob([t], { type: n })), i = document.createElement("a");
	i.href = r, i.download = e, document.body.append(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
function ut(e) {
	let t = document.createElement("iframe");
	t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0", document.body.append(t);
	let n = t.contentDocument;
	n && (n.open(), n.write(e), n.close(), setTimeout(() => {
		t.contentWindow?.focus(), t.contentWindow?.print(), setTimeout(() => t.remove(), 1e3);
	}, 250));
}
function dt(e = /* @__PURE__ */ new Date()) {
	return e.toISOString().slice(0, 10);
}
// src/calculators.ts
function ft(e) {
	return R`<ol class="steps">${e.steps.map((e) => R`<li>${e.text}${e.math ? R`<br><span class="math">${e.math}</span>` : ""}</li>`)}</ol>`;
}
function pt(e, t) {
	return R`<div class="result" role="status" aria-live="polite"><div>${t}</div><div class="big">${e.result}</div><details open><summary>Show the steps</summary>${ft(e)}</details></div>`;
}
var mt = class extends z {
	static widgetName = "fraction-calculator";
	render() {
		let e = (e) => `fc-${e}`;
		this.paint(R`<section class="card" aria-labelledby="${e("t")}">
      <h2 id="${e("t")}">Fraction calculator</h2>
      <p class="sub">Type fractions (3/4), mixed numbers (1 1/2) or decimals (0.5).</p>
      <form novalidate>
        <div class="row">
          <div><label for="${e("a")}">First number</label><input id="${e("a")}" name="a" inputmode="text" value="${this.attr("a", "3/4")}" autocomplete="off"></div>
          <div><label for="${e("op")}">Operation</label><select id="${e("op")}" name="op">
            ${[
			"+",
			"-",
			"×",
			"÷",
			"simplify"
		].map((e) => R`<option value="${e}" ${e === this.attr("op", "+") ? "selected" : ""}>${e === "simplify" ? "simplify first number" : e}</option>`)}
          </select></div>
          <div><label for="${e("b")}">Second number</label><input id="${e("b")}" name="b" inputmode="text" value="${this.attr("b", "1/6")}" autocomplete="off"></div>
        </div>
        <div class="actions"><button type="submit">Calculate</button></div>
      </form>
      <div class="out"></div>
      ${this.footer()}
    </section>`);
		let t = this.$("form");
		t.addEventListener("submit", (e) => {
			e.preventDefault();
			let n = new FormData(t), r = this.$(".out");
			try {
				let e = String(n.get("op"));
				r.innerHTML = pt(e === "simplify" ? oe(String(n.get("a"))) : se(String(n.get("a")), e, String(n.get("b"))), "Answer").value;
			} catch (e) {
				r.innerHTML = R`<p class="error" role="alert">${e instanceof y ? e.message : "Please check the numbers."}</p>`.value;
			}
		});
	}
}, ht = class extends z {
	static widgetName = "percentage-calculator";
	render() {
		let e = [
			{
				v: "of",
				label: "What is X% of Y?",
				a: "Percent (X)",
				b: "Number (Y)"
			},
			{
				v: "what",
				label: "X is what percent of Y?",
				a: "Part (X)",
				b: "Whole (Y)"
			},
			{
				v: "change",
				label: "Percent change from X to Y",
				a: "From (X)",
				b: "To (Y)"
			}
		], t = e.find((e) => e.v === this.attr("mode", "of")) ?? e[0];
		this.paint(R`<section class="card" aria-labelledby="pc-t">
      <h2 id="pc-t">Percentage calculator</h2>
      <p class="sub">Choose a question, enter two numbers and see the working.</p>
      <form novalidate>
        <div><label for="pc-mode">Question</label><select id="pc-mode" name="mode">${e.map((e) => R`<option value="${e.v}" ${e.v === t.v ? "selected" : ""}>${e.label}</option>`)}</select></div>
        <div class="row" style="margin-top:12px">
          <div><label for="pc-a" class="la">${t.a}</label><input id="pc-a" name="a" inputmode="decimal" value="15"></div>
          <div><label for="pc-b" class="lb">${t.b}</label><input id="pc-b" name="b" inputmode="decimal" value="80"></div>
        </div>
        <div class="actions"><button type="submit">Calculate</button></div>
      </form>
      <div class="out"></div>
      ${this.footer()}
    </section>`);
		let n = this.$("form");
		this.$("#pc-mode").addEventListener("change", (t) => {
			let n = e.find((e) => e.v === t.target.value);
			n && (this.$(".la").textContent = n.a, this.$(".lb").textContent = n.b);
		}), n.addEventListener("submit", (e) => {
			e.preventDefault();
			let t = new FormData(n), r = Number(String(t.get("a")).replace(/,/g, "")), i = Number(String(t.get("b")).replace(/,/g, "")), a = this.$(".out");
			try {
				if (!Number.isFinite(r) || !Number.isFinite(i) || String(t.get("a")).trim() === "" || String(t.get("b")).trim() === "") throw new y("Enter two numbers");
				let e = String(t.get("mode"));
				a.innerHTML = pt(e === "what" ? le(r, i) : e === "change" ? ue(r, i) : ce(r, i), "Answer").value;
			} catch (e) {
				a.innerHTML = R`<p class="error" role="alert">${e instanceof y ? e.message : "Please check the numbers."}</p>`.value;
			}
		});
	}
};
function gt() {
	B("ts-fraction-calculator", mt), B("ts-percentage-calculator", ht);
}
// ../english-tools/src/word-data.ts
var V = {
	a: [
		"cat",
		"map",
		"bag",
		"hat",
		"jam",
		"pan",
		"rat",
		"van",
		"cap",
		"fan",
		"dad",
		"tap"
	],
	e: [
		"bed",
		"pen",
		"hen",
		"net",
		"web",
		"leg",
		"ten",
		"jet",
		"red",
		"wet",
		"beg",
		"pet"
	],
	i: [
		"pig",
		"sit",
		"bin",
		"lip",
		"fix",
		"dig",
		"pin",
		"kit",
		"rib",
		"wig",
		"hid",
		"mix"
	],
	o: [
		"dog",
		"pot",
		"log",
		"box",
		"hop",
		"top",
		"fox",
		"mop",
		"cot",
		"jog",
		"rod",
		"dot"
	],
	u: [
		"sun",
		"bug",
		"cup",
		"hut",
		"mud",
		"rug",
		"bus",
		"nut",
		"tub",
		"gum",
		"pup",
		"jug"
	]
}, _t = {
	sh: [
		"ship",
		"shop",
		"shell",
		"shed",
		"shut",
		"sheep",
		"shoe",
		"shine"
	],
	ch: [
		"chip",
		"chin",
		"chop",
		"chat",
		"cheese",
		"chair",
		"check",
		"chest"
	],
	th: [
		"thin",
		"thick",
		"thumb",
		"think",
		"thank",
		"three",
		"throw",
		"this"
	],
	wh: [
		"when",
		"whip",
		"whale",
		"wheel",
		"whisk",
		"white",
		"which",
		"while"
	]
}, vt = {
	bl: [
		"black",
		"block",
		"blue",
		"blink"
	],
	cr: [
		"crab",
		"crib",
		"crop",
		"crust"
	],
	dr: [
		"drum",
		"drip",
		"drop",
		"dress"
	],
	fl: [
		"flag",
		"flip",
		"flat",
		"flop"
	],
	gr: [
		"grin",
		"grab",
		"grass",
		"green"
	],
	sp: [
		"spin",
		"spot",
		"spell",
		"spoon"
	],
	st: [
		"stop",
		"step",
		"star",
		"stamp"
	],
	tr: [
		"trip",
		"trap",
		"tree",
		"truck"
	]
}, yt = [
	["cap", "cape"],
	["tap", "tape"],
	["kit", "kite"],
	["pin", "pine"],
	["hop", "hope"],
	["not", "note"],
	["cub", "cube"],
	["tub", "tube"],
	["mad", "made"],
	["rid", "ride"],
	["cod", "code"],
	["hug", "huge"]
], bt = [
	{
		word: "big",
		match: "large",
		grades: [1, 2]
	},
	{
		word: "happy",
		match: "glad",
		grades: [1, 2]
	},
	{
		word: "fast",
		match: "quick",
		grades: [1, 2]
	},
	{
		word: "small",
		match: "tiny",
		grades: [1, 2]
	},
	{
		word: "begin",
		match: "start",
		grades: [2, 3]
	},
	{
		word: "shout",
		match: "yell",
		grades: [2, 3]
	},
	{
		word: "angry",
		match: "cross",
		grades: [2, 3]
	},
	{
		word: "close",
		match: "shut",
		grades: [2, 3]
	},
	{
		word: "brave",
		match: "courageous",
		grades: [3, 5]
	},
	{
		word: "tired",
		match: "exhausted",
		grades: [3, 5]
	},
	{
		word: "funny",
		match: "amusing",
		grades: [3, 5]
	},
	{
		word: "ancient",
		match: "very old",
		grades: [4, 6]
	},
	{
		word: "enormous",
		match: "huge",
		grades: [3, 5]
	},
	{
		word: "difficult",
		match: "hard",
		grades: [3, 5]
	},
	{
		word: "examine",
		match: "inspect",
		grades: [5, 7]
	},
	{
		word: "reluctant",
		match: "unwilling",
		grades: [6, 8]
	},
	{
		word: "abundant",
		match: "plentiful",
		grades: [6, 8]
	},
	{
		word: "accurate",
		match: "correct",
		grades: [5, 7]
	},
	{
		word: "conceal",
		match: "hide",
		grades: [5, 7]
	},
	{
		word: "frequent",
		match: "common",
		grades: [5, 7]
	},
	{
		word: "meticulous",
		match: "very careful",
		grades: [7, 10]
	},
	{
		word: "candid",
		match: "honest",
		grades: [7, 10]
	},
	{
		word: "obsolete",
		match: "out of date",
		grades: [8, 11]
	},
	{
		word: "benevolent",
		match: "kind",
		grades: [8, 11]
	},
	{
		word: "ambiguous",
		match: "unclear",
		grades: [8, 12]
	},
	{
		word: "diligent",
		match: "hard-working",
		grades: [7, 10]
	},
	{
		word: "lucid",
		match: "clear",
		grades: [9, 12]
	},
	{
		word: "ephemeral",
		match: "short-lived",
		grades: [10, 12]
	}
], xt = [
	{
		word: "hot",
		match: "cold",
		grades: [0, 1]
	},
	{
		word: "up",
		match: "down",
		grades: [0, 1]
	},
	{
		word: "open",
		match: "closed",
		grades: [1, 2]
	},
	{
		word: "full",
		match: "empty",
		grades: [1, 2]
	},
	{
		word: "early",
		match: "late",
		grades: [1, 2]
	},
	{
		word: "heavy",
		match: "light",
		grades: [2, 3]
	},
	{
		word: "rough",
		match: "smooth",
		grades: [2, 3]
	},
	{
		word: "noisy",
		match: "quiet",
		grades: [2, 3]
	},
	{
		word: "arrive",
		match: "leave",
		grades: [3, 4]
	},
	{
		word: "ancient",
		match: "modern",
		grades: [4, 6]
	},
	{
		word: "generous",
		match: "selfish",
		grades: [4, 6]
	},
	{
		word: "increase",
		match: "decrease",
		grades: [4, 6]
	},
	{
		word: "victory",
		match: "defeat",
		grades: [5, 7]
	},
	{
		word: "expand",
		match: "shrink",
		grades: [5, 7]
	},
	{
		word: "temporary",
		match: "permanent",
		grades: [6, 8]
	},
	{
		word: "scarce",
		match: "plentiful",
		grades: [6, 8]
	},
	{
		word: "transparent",
		match: "opaque",
		grades: [7, 9]
	},
	{
		word: "optimistic",
		match: "pessimistic",
		grades: [7, 10]
	},
	{
		word: "humble",
		match: "arrogant",
		grades: [7, 10]
	},
	{
		word: "concise",
		match: "wordy",
		grades: [8, 11]
	},
	{
		word: "frugal",
		match: "wasteful",
		grades: [9, 12]
	},
	{
		word: "candid",
		match: "secretive",
		grades: [9, 12]
	}
], St = [
	{
		sentence: "The DOG ran across the yard.",
		word: "DOG",
		pos: "noun",
		grades: [1, 3]
	},
	{
		sentence: "Mia JUMPED over the puddle.",
		word: "JUMPED",
		pos: "verb",
		grades: [1, 3]
	},
	{
		sentence: "We saw a TALL giraffe at the zoo.",
		word: "TALL",
		pos: "adjective",
		grades: [1, 3]
	},
	{
		sentence: "The turtle walked SLOWLY to the pond.",
		word: "SLOWLY",
		pos: "adverb",
		grades: [2, 4]
	},
	{
		sentence: "My brother READS comics every night.",
		word: "READS",
		pos: "verb",
		grades: [1, 3]
	},
	{
		sentence: "The SOFT blanket kept the baby warm.",
		word: "SOFT",
		pos: "adjective",
		grades: [1, 3]
	},
	{
		sentence: "Our TEACHER smiled at the class.",
		word: "TEACHER",
		pos: "noun",
		grades: [1, 3]
	},
	{
		sentence: "The choir sang BEAUTIFULLY at the concert.",
		word: "BEAUTIFULLY",
		pos: "adverb",
		grades: [3, 5]
	},
	{
		sentence: "The CURIOUS kitten sniffed the box.",
		word: "CURIOUS",
		pos: "adjective",
		grades: [3, 5]
	},
	{
		sentence: "Leaves FLOAT gently down the river.",
		word: "FLOAT",
		pos: "verb",
		grades: [2, 4]
	},
	{
		sentence: "Her KINDNESS surprised everyone.",
		word: "KINDNESS",
		pos: "noun",
		grades: [4, 6]
	},
	{
		sentence: "The volunteers worked TIRELESSLY all weekend.",
		word: "TIRELESSLY",
		pos: "adverb",
		grades: [5, 7]
	},
	{
		sentence: "The scientist ANALYSED the results carefully.",
		word: "ANALYSED",
		pos: "verb",
		grades: [6, 8]
	},
	{
		sentence: "Their FRIENDSHIP lasted many years.",
		word: "FRIENDSHIP",
		pos: "noun",
		grades: [4, 6]
	},
	{
		sentence: "The VAST desert stretched to the horizon.",
		word: "VAST",
		pos: "adjective",
		grades: [5, 7]
	},
	{
		sentence: "She answered the question CONFIDENTLY.",
		word: "CONFIDENTLY",
		pos: "adverb",
		grades: [5, 7]
	},
	{
		sentence: "The committee will ANNOUNCE the winner tomorrow.",
		word: "ANNOUNCE",
		pos: "verb",
		grades: [5, 8]
	},
	{
		sentence: "Hope is a powerful MOTIVATOR.",
		word: "MOTIVATOR",
		pos: "noun",
		grades: [7, 10]
	},
	{
		sentence: "The argument was surprisingly PERSUASIVE.",
		word: "PERSUASIVE",
		pos: "adjective",
		grades: [7, 10]
	},
	{
		sentence: "He RARELY misses a practice.",
		word: "RARELY",
		pos: "adverb",
		grades: [5, 8]
	}
], Ct = [
	{
		skill: "subject-verb-agreement",
		prompt: "Choose the word that completes the sentence: The birds ___ in the tree.",
		choices: [
			"sing",
			"sings",
			"singing"
		],
		answer: "sing",
		explanation: "“Birds” is plural, so it takes the plural verb “sing.”",
		grades: [1, 3]
	},
	{
		skill: "subject-verb-agreement",
		prompt: "Choose the word that completes the sentence: My sister ___ to school every day.",
		choices: [
			"walk",
			"walks",
			"walking"
		],
		answer: "walks",
		explanation: "“My sister” is one person, so the verb takes -s: “walks.”",
		grades: [1, 3]
	},
	{
		skill: "subject-verb-agreement",
		prompt: "Choose the correct sentence.",
		choices: ["Each of the students has a pencil.", "Each of the students have a pencil."],
		answer: "Each of the students has a pencil.",
		explanation: "“Each” is singular, so it takes “has.”",
		grades: [5, 8]
	},
	{
		skill: "subject-verb-agreement",
		prompt: "Choose the correct sentence.",
		choices: ["Neither the teacher nor the students were late.", "Neither the teacher nor the students was late."],
		answer: "Neither the teacher nor the students were late.",
		explanation: "With “neither…nor,” the verb agrees with the nearer subject, “students,” which is plural.",
		grades: [7, 10]
	},
	{
		skill: "punctuation",
		prompt: "Which sentence ends with the correct punctuation?",
		choices: [
			"Where is my backpack?",
			"Where is my backpack.",
			"Where is my backpack!"
		],
		answer: "Where is my backpack?",
		explanation: "It asks a question, so it ends with a question mark.",
		grades: [1, 2]
	},
	{
		skill: "punctuation",
		prompt: "Which sentence uses commas correctly in a list?",
		choices: [
			"I packed apples, bread, and cheese.",
			"I packed, apples bread and cheese.",
			"I packed apples bread, and, cheese."
		],
		answer: "I packed apples, bread, and cheese.",
		explanation: "Commas separate the items in a list.",
		grades: [2, 4]
	},
	{
		skill: "punctuation",
		prompt: "Which shows that the bike belongs to Sam?",
		choices: [
			"Sam's bike",
			"Sams bike",
			"Sams' bike"
		],
		answer: "Sam's bike",
		explanation: "A singular owner takes apostrophe + s: “Sam's.”",
		grades: [2, 4]
	},
	{
		skill: "punctuation",
		prompt: "Which shows toys belonging to more than one dog?",
		choices: [
			"the dogs' toys",
			"the dog's toys",
			"the dogs toys"
		],
		answer: "the dogs' toys",
		explanation: "For a plural noun ending in -s, add only an apostrophe after the s.",
		grades: [4, 6]
	},
	{
		skill: "punctuation",
		prompt: "Which sentence uses quotation marks correctly?",
		choices: [
			"“Let's go,” said Ana.",
			"“Let's go” said Ana.",
			"Let's go, “said Ana.”"
		],
		answer: "“Let's go,” said Ana.",
		explanation: "The spoken words and the comma go inside the quotation marks.",
		grades: [3, 5]
	},
	{
		skill: "punctuation",
		prompt: "Which sentence uses a semicolon correctly?",
		choices: [
			"It was raining; we stayed inside.",
			"It was raining; and we stayed inside.",
			"It was; raining we stayed inside."
		],
		answer: "It was raining; we stayed inside.",
		explanation: "A semicolon joins two complete, related sentences without “and.”",
		grades: [7, 10]
	},
	{
		skill: "capitalization",
		prompt: "Which sentence uses capital letters correctly?",
		choices: [
			"We visited Paris in June.",
			"we visited paris in june.",
			"We visited paris in June."
		],
		answer: "We visited Paris in June.",
		explanation: "Start the sentence with a capital, and capitalise names of places and months.",
		grades: [1, 3]
	},
	{
		skill: "capitalization",
		prompt: "Which sentence uses capital letters correctly?",
		choices: [
			"My friend Omar lives on Maple Street.",
			"My friend omar lives on maple street.",
			"my Friend Omar lives on Maple street."
		],
		answer: "My friend Omar lives on Maple Street.",
		explanation: "Names of people and streets are proper nouns, so they are capitalised.",
		grades: [2, 4]
	},
	{
		skill: "verb-tense",
		prompt: "Choose the past tense: Yesterday we ___ to the museum.",
		choices: [
			"go",
			"went",
			"going"
		],
		answer: "went",
		explanation: "“Yesterday” tells us it happened in the past; the past tense of “go” is “went.”",
		grades: [2, 4]
	},
	{
		skill: "verb-tense",
		prompt: "Choose the correct verb: By next year, she ___ her degree.",
		choices: [
			"will have finished",
			"has finished",
			"finished"
		],
		answer: "will have finished",
		explanation: "The future perfect shows an action that will be complete by a future time.",
		grades: [7, 10]
	},
	{
		skill: "verb-tense",
		prompt: "Choose the past tense: The children ___ the cake before lunch.",
		choices: [
			"eat",
			"ate",
			"eaten"
		],
		answer: "ate",
		explanation: "The simple past of “eat” is “ate.” “Eaten” needs a helper like “had.”",
		grades: [3, 5]
	},
	{
		skill: "pronouns",
		prompt: "Choose the correct pronoun: Mum and ___ baked cookies.",
		choices: [
			"I",
			"me",
			"myself"
		],
		answer: "I",
		explanation: "It is the subject of the sentence. Test it alone: “I baked cookies.”",
		grades: [3, 5]
	},
	{
		skill: "pronouns",
		prompt: "Choose the correct pronoun: The coach gave the medals to Lucy and ___.",
		choices: [
			"me",
			"I",
			"myself"
		],
		answer: "me",
		explanation: "After “to,” use the object pronoun. Test it alone: “gave the medals to me.”",
		grades: [4, 6]
	},
	{
		skill: "homophones",
		prompt: "Choose the correct word: ___ going to the park after school.",
		choices: [
			"They're",
			"Their",
			"There"
		],
		answer: "They're",
		explanation: "“They're” means “they are.”",
		grades: [3, 5]
	},
	{
		skill: "homophones",
		prompt: "Choose the correct word: The puppy wagged ___ tail.",
		choices: ["its", "it's"],
		answer: "its",
		explanation: "“Its” shows belonging; “it's” means “it is.”",
		grades: [3, 5]
	},
	{
		skill: "homophones",
		prompt: "Choose the correct word: The noise will ___ the baby.",
		choices: ["affect", "effect"],
		answer: "affect",
		explanation: "“Affect” is usually the verb (to influence); “effect” is usually the noun (a result).",
		grades: [6, 9]
	},
	{
		skill: "homophones",
		prompt: "Choose the correct word: I would rather walk ___ take the bus.",
		choices: ["than", "then"],
		answer: "than",
		explanation: "“Than” compares; “then” is about time.",
		grades: [4, 6]
	},
	{
		skill: "sentence-correction",
		prompt: "Which is a complete sentence?",
		choices: [
			"The tall boy with the red hat.",
			"The tall boy with the red hat laughed.",
			"Laughing with the red hat."
		],
		answer: "The tall boy with the red hat laughed.",
		explanation: "A complete sentence needs a subject and a verb; “laughed” is the verb.",
		grades: [2, 4]
	},
	{
		skill: "sentence-correction",
		prompt: "Which sentence fixes the run-on? “I finished my homework I went outside.”",
		choices: [
			"I finished my homework, so I went outside.",
			"I finished my homework I, went outside.",
			"I finished, my homework I went outside."
		],
		answer: "I finished my homework, so I went outside.",
		explanation: "A comma plus the joining word “so” correctly links the two sentences.",
		grades: [4, 6]
	},
	{
		skill: "sentence-correction",
		prompt: "Which sentence has no misplaced modifier?",
		choices: [
			"Walking to school, Jade saw a rainbow.",
			"Walking to school, a rainbow was seen by Jade.",
			"Jade saw a rainbow, walking to school it was."
		],
		answer: "Walking to school, Jade saw a rainbow.",
		explanation: "The person walking (Jade) comes right after the opening phrase.",
		grades: [8, 11]
	},
	{
		skill: "sentence-correction",
		prompt: "Which sentence is written in parallel structure?",
		choices: [
			"She likes hiking, swimming, and reading.",
			"She likes hiking, swimming, and to read.",
			"She likes to hike, swimming, and reading."
		],
		answer: "She likes hiking, swimming, and reading.",
		explanation: "All three items use the same -ing form.",
		grades: [7, 10]
	}
], wt = [
	{
		grades: [1, 2],
		words: [
			"friend",
			"said",
			"because",
			"would",
			"could",
			"there",
			"where",
			"again",
			"people",
			"school",
			"family",
			"always"
		]
	},
	{
		grades: [3, 4],
		words: [
			"believe",
			"different",
			"favourite",
			"important",
			"library",
			"minute",
			"surprise",
			"probably",
			"therefore",
			"breathe",
			"special",
			"answer"
		]
	},
	{
		grades: [5, 6],
		words: [
			"necessary",
			"separate",
			"definitely",
			"environment",
			"government",
			"temperature",
			"restaurant",
			"embarrass",
			"rhythm",
			"guarantee",
			"possession",
			"vehicle"
		]
	},
	{
		grades: [7, 9],
		words: [
			"accommodate",
			"occurrence",
			"conscientious",
			"miscellaneous",
			"privilege",
			"recommend",
			"maintenance",
			"parliament",
			"questionnaire",
			"acquaintance",
			"hierarchy",
			"colleague"
		]
	}
], Tt = [
	["color", "colour"],
	["favorite", "favourite"],
	["neighbor", "neighbour"],
	["behavior", "behaviour"],
	["honor", "honour"],
	["humor", "humour"],
	["center", "centre"],
	["theater", "theatre"],
	["meter", "metre"],
	["liter", "litre"],
	["organize", "organise"],
	["realize", "realise"],
	["recognize", "recognise"],
	["apologize", "apologise"],
	["analyze", "analyse"],
	["traveled", "travelled"],
	["canceled", "cancelled"],
	["gray", "grey"],
	["defense", "defence"],
	["catalog", "catalogue"],
	["mom", "mum"],
	["math", "maths"],
	["program", "programme"],
	["jewelry", "jewellery"],
	["practice", "practise"],
	["vapor", "vapour"],
	["capitalize", "capitalise"],
	["fiber", "fibre"]
], Et = new Map(Tt.map(([e, t]) => [e, t])), Dt = new Map(Tt.map(([e, t]) => [t, e])), Ot = /* @__PURE__ */ new Set([
	"practice",
	"practise",
	"program",
	"programme"
]);
function kt(e, t) {
	return e === e.toUpperCase() ? t.toUpperCase() : e[0] === e[0]?.toUpperCase() ? t[0]?.toUpperCase() + t.slice(1) : t;
}
function H(e, t) {
	let n = t === "en-GB" ? Et : Dt;
	return e.replace(/\b([A-Za-z]+)\b/g, (e) => {
		let t = e.toLowerCase();
		if (Ot.has(t)) return e;
		let r = n.get(t);
		if (r) return kt(e, r);
		for (let r of [
			"s",
			"es",
			"ing",
			"d",
			"ed",
			"ation",
			"ations",
			"er",
			"ers"
		]) if (t.endsWith(r)) {
			let i = t.slice(0, -r.length), a = n.get(i) ?? n.get(`${i}e`);
			if (a && !Ot.has(i)) return kt(e, (n.has(i) ? a : a.replace(/e$/, "")) + r);
		}
		return e;
	});
}
// ../english-tools/src/passages.ts
var At = [
	{
		id: "pip-and-the-red-ball",
		title: "Pip and the Red Ball",
		genre: "fiction",
		grades: [0, 1],
		text: "Pip is a little brown dog. Pip likes to dig. One day Pip dug a hole by the big tree. In the hole was a red ball! Pip ran to Sam with the ball. Sam threw the ball, and Pip ran fast to get it. Pip was a happy dog.",
		questions: [
			{
				skill: "literal",
				prompt: "What did Pip find in the hole?",
				choices: [
					"A bone",
					"A red ball",
					"A stick",
					"A hat"
				],
				answer: 1,
				explanation: "The story says, “In the hole was a red ball!”"
			},
			{
				skill: "literal",
				prompt: "Where did Pip dig the hole?",
				choices: [
					"By the big tree",
					"In the house",
					"At the park gate",
					"Under the car"
				],
				answer: 0,
				explanation: "Pip “dug a hole by the big tree.”"
			},
			{
				skill: "sequence",
				prompt: "What happened after Pip found the ball?",
				choices: [
					"Pip went to sleep",
					"Pip dug another hole",
					"Pip ran to Sam with the ball",
					"Pip hid the ball"
				],
				answer: 2,
				explanation: "Next, “Pip ran to Sam with the ball.”"
			},
			{
				skill: "inference",
				prompt: "How did Pip feel at the end?",
				choices: [
					"Sad",
					"Scared",
					"Happy",
					"Angry"
				],
				answer: 2,
				explanation: "The last sentence says Pip “was a happy dog.”"
			}
		]
	},
	{
		id: "seeds-need-help",
		title: "Seeds Need Help to Grow",
		genre: "nonfiction",
		grades: [0, 1],
		text: "A seed is small, but it can grow into a big plant. A seed needs water. It needs light from the sun. It needs soil to grow in. First, a little root grows down. Then a green shoot grows up. Soon there are leaves. With care, the plant can grow flowers too.",
		questions: [
			{
				skill: "literal",
				prompt: "Which of these does a seed need to grow?",
				choices: [
					"Water",
					"Sand only",
					"Snow",
					"Paper"
				],
				answer: 0,
				explanation: "The text says, “A seed needs water.”"
			},
			{
				skill: "sequence",
				prompt: "What grows first?",
				choices: [
					"Flowers",
					"Leaves",
					"A root",
					"Fruit"
				],
				answer: 2,
				explanation: "“First, a little root grows down.”"
			},
			{
				skill: "vocabulary",
				prompt: "A “shoot” in this text is…",
				choices: [
					"a game",
					"a new stem that grows up",
					"a kind of seed",
					"a drop of rain"
				],
				answer: 1,
				explanation: "“A green shoot grows up” before the leaves come, so it is the young stem."
			},
			{
				skill: "main-idea",
				prompt: "What is this text mostly about?",
				choices: [
					"How to cook seeds",
					"What a seed needs to grow into a plant",
					"Why the sun is hot",
					"Different kinds of flowers"
				],
				answer: 1,
				explanation: "Every sentence explains what a seed needs and how it grows."
			}
		]
	},
	{
		id: "the-lost-kite",
		title: "The Lost Kite",
		genre: "fiction",
		grades: [2, 3],
		text: "Lena held the string of her yellow kite as it climbed above the field. The wind tugged hard, and the kite danced higher and higher. Suddenly the string slipped through her fingers. Lena gasped as the kite drifted over the fence and caught in the branches of an old oak tree.\n\nHer brother Omar looked up at the tree. “We can’t climb that,” he said. “It’s too tall.” Lena thought for a moment. Then she remembered the long pole her grandfather used to pick apples. Together they carried the pole across the field. Omar held the bottom steady while Lena gently lifted the kite free. It fluttered down into her arms with only one small tear.\n\n“Grandpa’s apple pole saves the day,” Omar laughed. That evening, Lena patched the tear with tape so the kite would be ready for the next windy afternoon.",
		questions: [
			{
				skill: "literal",
				prompt: "Where did the kite get stuck?",
				choices: [
					"On the roof",
					"In an oak tree",
					"In a pond",
					"On the fence"
				],
				answer: 1,
				explanation: "The kite “caught in the branches of an old oak tree.”"
			},
			{
				skill: "inference",
				prompt: "Why did Lena think of her grandfather’s pole?",
				choices: [
					"She wanted to pick apples",
					"It was long enough to reach the kite",
					"Omar asked for it",
					"It could fix the tear"
				],
				answer: 1,
				explanation: "The tree was too tall to climb, so they needed something long to reach the kite."
			},
			{
				skill: "vocabulary",
				prompt: "In the story, “fluttered” most nearly means…",
				choices: [
					"crashed loudly",
					"moved gently through the air",
					"ripped apart",
					"flew away fast"
				],
				answer: 1,
				explanation: "The kite came “down into her arms” softly, so it moved gently."
			},
			{
				skill: "sequence",
				prompt: "What did Lena do at the end of the day?",
				choices: [
					"Bought a new kite",
					"Climbed the tree",
					"Patched the tear with tape",
					"Gave the kite to Omar"
				],
				answer: 2,
				explanation: "“That evening, Lena patched the tear with tape.”"
			}
		]
	},
	{
		id: "how-bees-help-plants",
		title: "How Bees Help Plants",
		genre: "nonfiction",
		grades: [2, 3],
		text: "Bees are small insects, but they do a very big job. When a bee visits a flower, it drinks a sweet liquid called nectar. While it drinks, a yellow powder called pollen sticks to the tiny hairs on its body.\n\nWhen the bee flies to the next flower, some of that pollen rubs off. Moving pollen from flower to flower is called pollination. Many plants need pollination to make fruit and seeds. Apples, cherries, and pumpkins are a few of the foods that depend on insects like bees.\n\nHoneybees also take nectar back to their hive. There, they turn it into honey, which they store as food for the winter. Next time you see a bee buzzing around a garden, remember that it is helping plants grow.",
		questions: [
			{
				skill: "vocabulary",
				prompt: "What is pollination?",
				choices: [
					"Making honey in a hive",
					"Moving pollen from flower to flower",
					"Drinking water from leaves",
					"Building a nest"
				],
				answer: 1,
				explanation: "The text says, “Moving pollen from flower to flower is called pollination.”"
			},
			{
				skill: "literal",
				prompt: "Where does pollen stick on a bee?",
				choices: [
					"On its wings only",
					"On the tiny hairs on its body",
					"Inside its mouth",
					"On its eyes"
				],
				answer: 1,
				explanation: "Pollen “sticks to the tiny hairs on its body.”"
			},
			{
				skill: "main-idea",
				prompt: "What is the main idea of the text?",
				choices: [
					"Bees are dangerous",
					"Bees help plants make fruit and seeds",
					"Honey is sweet",
					"Gardens need fences"
				],
				answer: 1,
				explanation: "The text explains how bees move pollen so plants can make fruit and seeds."
			},
			{
				skill: "inference",
				prompt: "Why do honeybees store honey?",
				choices: [
					"To sell it",
					"To feed on in winter",
					"To attract flowers",
					"To build the hive walls"
				],
				answer: 1,
				explanation: "They store it “as food for the winter.”"
			}
		]
	},
	{
		id: "market-day",
		title: "Market Day",
		genre: "fiction",
		grades: [2, 3],
		text: "Every Saturday, Ayo helped his aunt at her fruit stall in the town market. This week she gave him an important job: he would be in charge of the change box.\n\nThe first customer bought three mangoes for six dollars and paid with a ten-dollar note. Ayo counted carefully. “Seven, eight, nine, ten,” he said, placing four dollars in her hand. His aunt smiled and nodded.\n\nBy lunchtime the stall was busy. A man wanted bananas, a girl wanted oranges, and an old woman asked which melons were ripest. Ayo did not rush. He checked every sum twice before handing back any money. When the market closed, his aunt counted the box. Every coin was where it should be. “You were slow and careful,” she said, “and that is exactly what a good shopkeeper needs.”",
		questions: [
			{
				skill: "literal",
				prompt: "What job did Ayo’s aunt give him?",
				choices: [
					"Picking fruit",
					"Looking after the change box",
					"Carrying melons",
					"Opening the stall"
				],
				answer: 1,
				explanation: "“He would be in charge of the change box.”"
			},
			{
				skill: "inference",
				prompt: "Why did Ayo say “Seven, eight, nine, ten” to the first customer?",
				choices: [
					"He was counting mangoes",
					"He was counting up from six to ten to give change",
					"He was reading prices",
					"He was counting customers"
				],
				answer: 1,
				explanation: "The mangoes cost six dollars, so he counted up from six to ten: four dollars change."
			},
			{
				skill: "literal",
				prompt: "How did Ayo make sure he made no mistakes?",
				choices: [
					"He used a calculator",
					"He asked the customers",
					"He checked every sum twice",
					"He let his aunt do it"
				],
				answer: 2,
				explanation: "“He checked every sum twice before handing back any money.”"
			},
			{
				skill: "main-idea",
				prompt: "What lesson does the story teach?",
				choices: [
					"Markets are noisy",
					"Being careful matters more than being fast",
					"Mangoes are expensive",
					"Saturdays are for resting"
				],
				answer: 1,
				explanation: "His aunt praises him for being “slow and careful.”"
			}
		]
	},
	{
		id: "the-lighthouse-logbook",
		title: "The Lighthouse Logbook",
		genre: "fiction",
		grades: [4, 5],
		text: "When Grandma Rosa retired as the keeper of the Cape Mira lighthouse, she gave Teo a gift: an old logbook with a cracked leather cover. “Every keeper wrote in it,” she said. “Weather, ships, storms. Now it’s your turn to read it.”\n\nTeo expected the pages to be boring lists. Instead, they were full of surprises. In 1952, a keeper had written about a fog so thick he could not see his own hand, so he rang the brass bell every thirty seconds for eleven hours. In 1978, a fishing boat with a broken engine had drifted toward the rocks until the beam of the light helped its crew steer to safety.\n\nThe last entry was in Grandma Rosa’s neat handwriting: “Automatic light installed today. The lamp no longer needs me, but the coast will always need someone who remembers.”\n\nTeo closed the book slowly. He understood now why his grandmother had chosen to give it to him. That night he took a pencil and, on the first empty page, began his own entry about the weather.",
		questions: [
			{
				skill: "literal",
				prompt: "What did the keeper in 1952 do during the thick fog?",
				choices: [
					"Left the lighthouse",
					"Rang the bell every thirty seconds",
					"Turned off the lamp",
					"Sent a radio message"
				],
				answer: 1,
				explanation: "He “rang the brass bell every thirty seconds for eleven hours.”"
			},
			{
				skill: "inference",
				prompt: "Why did Teo expect the logbook to be boring at first?",
				choices: [
					"He did not like his grandmother",
					"He thought it would only be lists of weather and ships",
					"It had no pages",
					"It was written in another language"
				],
				answer: 1,
				explanation: "“Teo expected the pages to be boring lists.”"
			},
			{
				skill: "vocabulary",
				prompt: "In the story, an “entry” is…",
				choices: [
					"a door into a building",
					"a piece of writing added to a log",
					"a ticket to a show",
					"a type of ship"
				],
				answer: 1,
				explanation: "Keepers wrote entries in the logbook, and Teo begins “his own entry.”"
			},
			{
				skill: "inference",
				prompt: "What does Grandma Rosa mean by “the coast will always need someone who remembers”?",
				choices: [
					"People should keep the history and stories of the lighthouse alive",
					"The new lamp will break",
					"Teo must become a lighthouse keeper",
					"Ships will stop sailing"
				],
				answer: 0,
				explanation: "The machine runs the light, but the stories and lessons still need a person to keep them."
			}
		]
	},
	{
		id: "where-rain-comes-from",
		title: "Where Does Rain Come From?",
		genre: "nonfiction",
		grades: [4, 5],
		text: "The water you drank today may once have been part of a cloud, an ocean, or even a glacier. That is because Earth’s water moves in a never-ending loop called the water cycle.\n\nThe cycle is powered by the Sun. When sunlight warms oceans, lakes, and puddles, some of the water turns into an invisible gas called water vapour. This change is called evaporation. Plants add more vapour by releasing water through their leaves.\n\nWarm, moist air rises. As it goes higher, it cools, and the vapour turns back into tiny droplets of liquid water. This is condensation, and billions of these droplets together form clouds.\n\nInside a cloud, droplets bump into one another and join, growing heavier. When they become too heavy to stay up, they fall as precipitation: rain, snow, sleet, or hail, depending on the temperature.\n\nThe fallen water collects in rivers, lakes, oceans, and underground. Then the Sun warms it again, and the cycle continues.",
		questions: [
			{
				skill: "vocabulary",
				prompt: "What is evaporation?",
				choices: [
					"Water falling from clouds",
					"Liquid water turning into water vapour",
					"Water freezing into ice",
					"Water soaking into soil"
				],
				answer: 1,
				explanation: "Warming water turns into vapour, and “this change is called evaporation.”"
			},
			{
				skill: "sequence",
				prompt: "Which order is correct?",
				choices: [
					"Precipitation, evaporation, condensation",
					"Evaporation, condensation, precipitation",
					"Condensation, collection, evaporation",
					"Collection, precipitation, condensation"
				],
				answer: 1,
				explanation: "Water evaporates, condenses into clouds, then falls as precipitation."
			},
			{
				skill: "literal",
				prompt: "What makes cloud droplets fall?",
				choices: [
					"They become too heavy to stay up",
					"The wind stops",
					"The Sun pulls them down",
					"They turn into vapour"
				],
				answer: 0,
				explanation: "“When they become too heavy to stay up, they fall as precipitation.”"
			},
			{
				skill: "author-purpose",
				prompt: "Why did the author write this text?",
				choices: [
					"To persuade readers to save water",
					"To explain how water moves around Earth",
					"To tell a story about a cloud",
					"To compare oceans and lakes"
				],
				answer: 1,
				explanation: "The text explains each stage of the water cycle."
			}
		]
	},
	{
		id: "science-fair-surprise",
		title: "The Science Fair Surprise",
		genre: "fiction",
		grades: [4, 5],
		text: "Priya had planned her science fair project for weeks. She wanted to show that plants grow taller with music, so she placed one bean plant beside a speaker and another in a quiet room. She watered them equally and measured them every morning.\n\nBut after two weeks, the quiet plant was taller. Priya stared at her chart in dismay. “My experiment failed,” she told her teacher, Mr. Okafor.\n\nMr. Okafor studied the chart. “Did it fail,” he asked, “or did it give you an answer you didn’t expect?” He pointed out that the quiet room had a large window, while the speaker sat in a darker corner. “Maybe light mattered more than sound.”\n\nPriya’s eyes widened. She had not kept everything else the same. On the day of the fair, she displayed her results honestly, with a new section titled “What I Would Change.” The judges spent more time at her table than at any other.",
		questions: [
			{
				skill: "literal",
				prompt: "What did Priya expect to happen?",
				choices: [
					"The plant with music would grow taller",
					"Both plants would die",
					"The quiet plant would grow taller",
					"Neither plant would grow"
				],
				answer: 0,
				explanation: "She “wanted to show that plants grow taller with music.”"
			},
			{
				skill: "inference",
				prompt: "Why might the quiet plant have grown taller?",
				choices: [
					"It got more water",
					"It got more light from the window",
					"It was a different kind of plant",
					"Priya measured it wrong"
				],
				answer: 1,
				explanation: "Mr. Okafor notices the quiet room had a large window and the speaker was in a darker corner."
			},
			{
				skill: "vocabulary",
				prompt: "“In dismay” most nearly means…",
				choices: [
					"with excitement",
					"with worry and disappointment",
					"with boredom",
					"with anger at a friend"
				],
				answer: 1,
				explanation: "Priya thought her experiment had failed, so she felt disappointed and worried."
			},
			{
				skill: "main-idea",
				prompt: "What is the main message of the story?",
				choices: [
					"Music helps plants grow",
					"An unexpected result can still teach you something",
					"Science fairs are difficult",
					"Teachers always know the answer"
				],
				answer: 1,
				explanation: "Priya learns from her result and shares it honestly."
			}
		]
	},
	{
		id: "volcanoes-windows-into-earth",
		title: "Volcanoes: Windows into the Earth",
		genre: "nonfiction",
		grades: [6, 8],
		text: "Far beneath our feet, temperatures are high enough to melt rock. This molten rock, called magma, is less dense than the solid rock around it, so it slowly rises. When magma reaches the surface through an opening in Earth’s crust, it is called lava, and the opening is a volcano.\n\nMost volcanoes form along the edges of tectonic plates, the giant slabs that make up Earth’s outer shell. Where one plate slides beneath another, rock melts and feeds chains of volcanoes. The Pacific “Ring of Fire,” which circles the Pacific Ocean, contains a large share of the world’s active volcanoes for this reason.\n\nSome volcanoes, however, sit far from plate edges. The Hawaiian Islands formed over a hot spot, a place where unusually hot material rises from deep inside the Earth. As the Pacific Plate moved over the hot spot, it left behind a line of volcanic islands, with the youngest still active today.\n\nEruptions can be destructive, burying land in ash or lava. Yet volcanoes also build new land, and volcanic soils are often rich in nutrients. Scientists called volcanologists monitor earthquakes, gas levels, and changes in the ground to warn communities before an eruption.",
		questions: [
			{
				skill: "vocabulary",
				prompt: "What is the difference between magma and lava?",
				choices: [
					"Magma is cooler than lava",
					"Magma is below the surface; lava has reached the surface",
					"Lava is solid; magma is liquid",
					"There is no difference"
				],
				answer: 1,
				explanation: "Molten rock underground is magma; when it reaches the surface it “is called lava.”"
			},
			{
				skill: "literal",
				prompt: "Why does the Ring of Fire have so many volcanoes?",
				choices: [
					"It is very hot near the equator",
					"Plates meet and one slides beneath another there",
					"It is close to Hawaii",
					"The ocean is shallow there"
				],
				answer: 1,
				explanation: "Volcanoes form where plates meet, and the Ring of Fire circles plate edges around the Pacific."
			},
			{
				skill: "inference",
				prompt: "What can you infer about the oldest Hawaiian islands?",
				choices: [
					"They are the most active",
					"They have moved farthest from the hot spot",
					"They are still growing fastest",
					"They formed at a plate edge"
				],
				answer: 1,
				explanation: "The plate moved over the hot spot, so older islands were carried away from it while the youngest is still active."
			},
			{
				skill: "author-purpose",
				prompt: "Why does the author include the final paragraph?",
				choices: [
					"To show volcanoes are only harmful",
					"To give a balanced view of volcanoes’ effects and how people stay safe",
					"To tell a story about one eruption",
					"To explain how to climb a volcano"
				],
				answer: 1,
				explanation: "It mentions harm, benefits, and monitoring, giving a balanced picture."
			}
		]
	},
	{
		id: "the-bridge-team",
		title: "The Bridge Team",
		genre: "fiction",
		grades: [6, 8],
		text: "The challenge sounded simple: build a bridge from 100 wooden craft sticks and glue that could hold the heaviest load. Jonah wanted a long, flat bridge because it looked impressive. Amara wanted triangles everywhere because she had read that triangles are strong. Wei said nothing and sketched in his notebook.\n\nFor two lunch breaks, Jonah and Amara argued. Their first test bridge, built Jonah’s way, sagged and snapped under four textbooks. Amara folded her arms. “Told you.”\n\nThat afternoon, Wei finally opened his notebook. He had drawn Jonah’s flat road deck supported by Amara’s triangles underneath, in a pattern he had copied from a railway bridge near his house. “It’s both your ideas,” he said quietly.\n\nThe new bridge held eleven textbooks before a single joint cracked. It did not win first place—that went to a team whose bridge held fourteen—but when their teacher asked each group what they had learned, Jonah spoke first. “The best design was the one we stopped arguing about long enough to build.”",
		questions: [
			{
				skill: "literal",
				prompt: "How many textbooks did the final bridge hold?",
				choices: [
					"Four",
					"Eleven",
					"Fourteen",
					"One hundred"
				],
				answer: 1,
				explanation: "“The new bridge held eleven textbooks.”"
			},
			{
				skill: "inference",
				prompt: "What does Wei’s behaviour suggest about him?",
				choices: [
					"He was not interested in the project",
					"He listened and thought before sharing a plan",
					"He wanted to work alone",
					"He disliked his teammates"
				],
				answer: 1,
				explanation: "He sketched quietly and then combined both ideas into one plan."
			},
			{
				skill: "main-idea",
				prompt: "Which statement best expresses the theme?",
				choices: [
					"Winning is all that matters",
					"Combining ideas and cooperating leads to better results",
					"Triangles are always the answer",
					"Flat bridges are best"
				],
				answer: 1,
				explanation: "The team succeeds when Wei combines both ideas, and Jonah reflects on teamwork."
			},
			{
				skill: "vocabulary",
				prompt: "In the story, “sagged” most nearly means…",
				choices: [
					"sank or bent downward in the middle",
					"stood up straight",
					"grew longer",
					"made a loud noise"
				],
				answer: 0,
				explanation: "The bridge sagged before it snapped, so it bent downward under the weight."
			}
		]
	},
	{
		id: "why-we-sleep",
		title: "Why We Sleep",
		genre: "nonfiction",
		grades: [6, 8],
		text: "You spend about a third of your life asleep, and that time is far from wasted. While you sleep, your brain is busy. Researchers have found that sleep helps the brain sort and store what you learned during the day, which is one reason a good night’s rest before a test is better than staying up late to study.\n\nSleep also gives the body a chance to recover. Muscles repair, growth hormones are released, and the immune system does important work. People who regularly get too little sleep tend to find it harder to concentrate, control their mood, and fight off illness.\n\nTeenagers face a particular challenge. During adolescence, the body clock shifts so that many teens naturally feel sleepy later at night, yet school often starts early in the morning. Health organisations generally recommend that teenagers get about eight to ten hours of sleep a night, but surveys suggest many get less.\n\nSimple habits can help: keeping a regular bedtime, putting screens away before sleep, and keeping the bedroom dark and quiet. Sleep is not a luxury; it is one of the foundations of health and learning.",
		questions: [
			{
				skill: "literal",
				prompt: "According to the text, how does sleep help learning?",
				choices: [
					"It replaces studying",
					"It helps the brain sort and store what was learned",
					"It makes tests easier",
					"It gives you more energy to read at night"
				],
				answer: 1,
				explanation: "Sleep “helps the brain sort and store what you learned during the day.”"
			},
			{
				skill: "inference",
				prompt: "Why might many teenagers get less sleep than recommended?",
				choices: [
					"They do not need much sleep",
					"Their body clocks shift later but school starts early",
					"They sleep too much at weekends",
					"Their muscles do not need to repair"
				],
				answer: 1,
				explanation: "Teens feel sleepy later, “yet school often starts early in the morning.”"
			},
			{
				skill: "author-purpose",
				prompt: "What is the author’s main purpose?",
				choices: [
					"To entertain with a story",
					"To explain why sleep matters and encourage good habits",
					"To sell a sleep product",
					"To compare animals’ sleep"
				],
				answer: 1,
				explanation: "The text explains benefits of sleep and ends with practical habits."
			},
			{
				skill: "vocabulary",
				prompt: "In the last paragraph, “luxury” means…",
				choices: [
					"something necessary",
					"something pleasant but not essential",
					"a kind of medicine",
					"a bedtime routine"
				],
				answer: 1,
				explanation: "The author says sleep is NOT a luxury but a foundation, so a luxury is something nice but not needed."
			}
		]
	},
	{
		id: "letters-across-the-ocean",
		title: "Letters Across the Ocean",
		genre: "fiction",
		grades: [6, 8],
		text: "Halima’s teacher had announced the pen-pal project with great enthusiasm, but Halima felt only dread. Writing to a stranger in another country? What would she even say?\n\nHer first letter to Freya, a girl in a small town in Norway, was three stiff sentences about the weather. Freya’s reply was four pages long. She described the winter months when the sun barely rose, the way her grandfather smoked fish in a wooden hut, and her secret ambition to design video games. At the end she asked, “What is something about your life that would surprise me?”\n\nHalima read the question many times. Then she wrote about the spice market where her uncle worked, the sound of rain on the metal roof during monsoon season, and the comic she drew in the back of her maths notebook. Her letter grew to five pages.\n\nBy the end of the year, the two girls had exchanged eleven letters and planned a comic together, with Freya inventing the levels and Halima drawing the characters. On the final day of the project, Halima’s teacher asked what she had learned. Halima thought for a moment. “That a stranger is just a friend you haven’t written to yet.”",
		questions: [
			{
				skill: "inference",
				prompt: "How did Halima feel about the project at first?",
				choices: [
					"Excited",
					"Worried and reluctant",
					"Bored but confident",
					"Angry at her teacher"
				],
				answer: 1,
				explanation: "She “felt only dread,” which means fear or worry."
			},
			{
				skill: "literal",
				prompt: "What question in Freya’s letter changed Halima’s writing?",
				choices: [
					"What is your favourite food?",
					"What is something about your life that would surprise me?",
					"Do you like video games?",
					"What is the weather like?"
				],
				answer: 1,
				explanation: "After reading this question, Halima wrote a much longer, more personal letter."
			},
			{
				skill: "sequence",
				prompt: "What did the girls do by the end of the year?",
				choices: [
					"Met in person",
					"Planned a comic together",
					"Stopped writing",
					"Started a video game company"
				],
				answer: 1,
				explanation: "They “planned a comic together.”"
			},
			{
				skill: "main-idea",
				prompt: "What does Halima’s final sentence show?",
				choices: [
					"She still dislikes strangers",
					"Her view of strangers and friendship changed",
					"She wants a new pen pal",
					"She prefers drawing to writing"
				],
				answer: 1,
				explanation: "She now sees a stranger as a possible friend."
			}
		]
	}
];
function U(e) {
	let t = At.find((t) => t.id === e);
	if (!t) throw Error(`Unknown passage "${e}"`);
	return t;
}
function jt(e) {
	return At.filter((t) => e >= t.grades[0] && e <= t.grades[1]);
}
// ../english-tools/src/activities.ts
function W(e, t, n, r, i) {
	return {
		prompt: e,
		answer: t,
		kind: "choice",
		choices: r.shuffle([t, ...n.filter((e) => e !== t)]),
		solution: [{ text: i }]
	};
}
function Mt(e, t, n, r = () => !1) {
	return e.shuffle(t.filter((e) => !r(e))).slice(0, n);
}
var Nt = (e, t) => {
	let n = [...e].sort((e, t) => e.grades[0] - t.grades[0]), r = Math.ceil(n.length / 3);
	return t === 1 ? n.slice(0, r + 1) : t === 2 ? n.slice(r - 1, r * 2 + 1) : n.slice(r * 2 - 1);
};
function Pt(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /([a-z])\1/.exec(e);
	r && n.add(e.replace(r[0], r[1])), e.includes("ie") && n.add(e.replace("ie", "ei")), e.includes("ei") && n.add(e.replace("ei", "ie"));
	let i = [...e].map((e, t) => "aeiou".includes(e) ? t : -1).filter((e) => e > 0);
	for (let r of t.shuffle(i).slice(0, 2)) {
		let i = e[r], a = t.pick([..."aeiou"].filter((e) => e !== i));
		n.add(e.slice(0, r) + a + e.slice(r + 1));
	}
	let a = [...e].map((t, n) => /[bcdfglmnprst]/.test(t) && e[n + 1] !== t && e[n - 1] !== t ? n : -1).filter((e) => e > 0);
	if (a.length) {
		let r = t.pick(a);
		n.add(e.slice(0, r + 1) + e[r] + e.slice(r + 1));
	}
	return n.delete(e), [...n];
}
var Ft = new Map([
	{
		id: "short-vowels",
		title: "Short vowel sounds",
		skill: "phonics",
		grades: [0, 1],
		description: "Hear and spot the short vowel in simple consonant-vowel-consonant words.",
		generate(e, t) {
			let n = Object.keys(V), r = e.pick(n), i = e.pick(V[r]);
			if (t === 1) return W(`Which vowel is in the word “${i}”?`, r, n.filter((e) => e !== r).slice(0, 3), e, `Say it slowly: ${i.split("").join("-")}. The middle sound is short “${r}”.`);
			if (t === 2) {
				let t = n.filter((e) => e !== r).map((t) => e.pick(V[t]));
				return W(`Which word has the same middle sound as “${i}”?`, e.pick(V[r].filter((e) => e !== i)), e.shuffle(t).slice(0, 3), e, `“${i}” has a short “${r}” sound in the middle.`);
			}
			let a = Mt(e, V[r], 3), o = e.pick(n.filter((e) => e !== r)), s = e.pick(V[o]);
			return W(`Which word does NOT have the short “${r}” sound?`, s, a, e, `“${s}” has a short “${o}” sound. The others (${a.join(", ")}) have a short “${r}”.`);
		}
	},
	{
		id: "digraphs-and-blends",
		title: "Digraphs and blends",
		skill: "phonics",
		grades: [1, 2],
		description: "Recognise sh, ch, th, wh and common consonant blends at the start of words.",
		generate(e, t) {
			if (t <= 2) {
				let n = Object.keys(_t), r = e.pick(n), i = e.pick(_t[r]);
				if (t === 1) return W(`Which sound does “${i}” start with?`, r, n.filter((e) => e !== r), e, `“${i}” begins with the letters ${r}, which make one sound together.`);
				let a = e.pick(_t[r].filter((e) => e !== i)), o = n.filter((e) => e !== r).map((t) => e.pick(_t[t]));
				return W(`Which word starts with the same sound as “${i}”?`, a, o, e, `Both start with “${r}”.`);
			}
			let n = Object.keys(vt), r = e.pick(n), i = e.pick(vt[r]);
			return W(`Which blend begins the word “${i}”?`, r, Mt(e, n, 3, (e) => e === r), e, `In “${i}” you can hear both sounds: ${r.split("").join(" + ")}.`);
		}
	},
	{
		id: "magic-e",
		title: "Silent e (magic e)",
		skill: "phonics",
		grades: [1, 2],
		description: "See how a final silent e changes a short vowel to a long vowel.",
		generate(e, t) {
			let [n, r] = e.pick(yt);
			return t === 1 ? {
				prompt: `Add a silent e to “${n}”. What new word do you get?`,
				answer: r,
				kind: "text",
				solution: [{ text: `${n} + e = ${r}. The e makes the vowel say its name.` }]
			} : W("Which word has a long vowel sound?", r, [n, ...Mt(e, yt, 3, (e) => e[0] === n).map((e) => e[0]).slice(0, 2)], e, `“${r}” ends in a silent e, which makes the vowel long.`);
		}
	},
	{
		id: "synonyms",
		title: "Synonyms",
		skill: "vocabulary",
		grades: [1, 10],
		description: "Choose the word with the same or nearly the same meaning.",
		generate(e, t) {
			let n = Nt(bt, t), r = e.pick(n), i = Mt(e, bt, 3, (e) => e.word === r.word || e.match === r.match).map((e) => e.match);
			return W(`Which word or phrase means almost the same as “${r.word}”?`, r.match, i, e, `“${r.word}” and “${r.match}” have similar meanings.`);
		}
	},
	{
		id: "antonyms",
		title: "Antonyms",
		skill: "vocabulary",
		grades: [0, 10],
		description: "Choose the word with the opposite meaning.",
		generate(e, t) {
			let n = Nt(xt, t), r = e.pick(n), i = Mt(e, xt, 3, (e) => e.word === r.word || e.match === r.match || e.word === r.match).map((e) => e.word);
			return W(`Which word means the opposite of “${r.word}”?`, r.match, i, e, `“${r.word}” and “${r.match}” are opposites.`);
		}
	},
	{
		id: "parts-of-speech",
		title: "Parts of speech",
		skill: "grammar",
		grades: [1, 8],
		description: "Identify nouns, verbs, adjectives and adverbs in a sentence.",
		generate(e, t, n) {
			let r = e.pick(Nt(St, t)), i = [
				"noun",
				"verb",
				"adjective",
				"adverb"
			], a = H(r.sentence, n), o = H(r.word.toLowerCase(), n);
			return W(`In the sentence “${a}”, what part of speech is the word in capitals?`, r.pos, i.filter((e) => e !== r.pos), e, `“${o}” ${{
				noun: "names a person, place, thing or idea",
				verb: "shows an action or state",
				adjective: "describes a noun",
				adverb: "describes how, when or where an action happens"
			}[r.pos]}, so it is ${r.pos === "adjective" || r.pos === "adverb" ? "an" : "a"} ${r.pos}.`);
		}
	},
	{
		id: "grammar-usage",
		title: "Grammar and punctuation",
		skill: "grammar",
		grades: [1, 10],
		description: "Subject-verb agreement, punctuation, capital letters, tense, pronouns and commonly confused words.",
		generate(e, t, n) {
			let r = e.pick(Nt(Ct, t)), i = (e) => H(e, n);
			return {
				prompt: i(r.prompt),
				answer: i(r.answer),
				kind: "choice",
				choices: e.shuffle(r.choices.map(i)),
				solution: [{ text: i(r.explanation) }]
			};
		}
	},
	{
		id: "spelling",
		title: "Spelling",
		skill: "spelling",
		grades: [1, 9],
		description: "Pick the correctly spelled word from close misspellings (American or British spelling).",
		generate(e, t, n) {
			let r = t === 1 ? wt.slice(0, 2) : t === 2 ? wt.slice(1, 3) : wt.slice(2), i = e.pick(r), a = H(e.pick(i.words), n);
			return W("Which word is spelled correctly?", a, Pt(a, e).filter((e) => !Tt.some((t) => t.includes(e))).slice(0, 3), e, `The correct spelling is “${a}”.`);
		}
	},
	{
		id: "us-uk-spelling",
		title: "American and British spelling",
		skill: "spelling",
		grades: [3, 8],
		description: "Choose the American (en-US) or British (en-GB) spelling of a word.",
		generate(e, t, n) {
			let [r, i] = e.pick(Tt.filter((e) => ![
				"practice",
				"program",
				"mom",
				"math"
			].includes(e[0]))), a = n === "en-GB" ? i : r, o = n === "en-GB" ? r : i;
			return W(`Which is the ${n === "en-GB" ? "British" : "American"} spelling?`, a, [o], e, `${n === "en-GB" ? "British" : "American"} English spells it “${a}”; ${n === "en-GB" ? "American" : "British"} English uses “${o}”. Both are correct in their own variety.`);
		}
	}
].map((e) => [e.id, e]));
function It(e) {
	let t = Ft.get(e);
	if (!t) throw Error(`Unknown English activity "${e}"`);
	return t;
}
function Lt(e, t) {
	let n = It(e), r = t.difficulty ?? 2, i = t.seed >>> 0;
	return {
		...n.generate(Ae(i), r, t.variant ?? "en-US"),
		id: `${n.id}:${r}:${i}`,
		topic: n.id,
		difficulty: r,
		seed: i
	};
}
function Rt(e) {
	let t = typeof e.seed == "string" ? C(e.seed) : e.seed >>> 0, n = /* @__PURE__ */ new Set(), r = [];
	for (let i = 0; i < e.count; i++) {
		let a = e.activities[i % e.activities.length], o = Lt(a, {
			seed: je(t, i),
			difficulty: e.difficulty,
			variant: e.variant
		});
		for (let r = 1; n.has(o.prompt) && r < 30; r++) o = Lt(a, {
			seed: je(t, i + r * 1e3),
			difficulty: e.difficulty,
			variant: e.variant
		});
		n.add(o.prompt), r.push(o);
	}
	return r;
}
function zt(e, t = "en-US") {
	let n = (e) => H(e, t);
	return e.questions.map((t, r) => ({
		id: `passage:${e.id}:${r}`,
		topic: `reading:${t.skill}`,
		difficulty: 2,
		seed: r,
		prompt: n(t.prompt),
		answer: n(t.choices[t.answer]),
		kind: "choice",
		choices: t.choices.map(n),
		solution: [{ text: n(t.explanation) }]
	}));
}
function Bt(e, t = "en-US") {
	return H(e.text, t);
}
// src/games.ts
function Vt(e, t) {
	let n = [];
	for (let t of [
		2,
		4,
		5,
		8,
		10,
		20
	]) for (let r = 1; r < t; r++) {
		let a = i(r, t);
		a.d === t && n.push([p(a), e.chance(.5) ? te(a) : `${te(i(r * 100, t))}%`]);
	}
	let r = /* @__PURE__ */ new Set();
	return e.shuffle(n).filter(([, e]) => !r.has(e) && (r.add(e), !0)).slice(0, t);
}
function Ht(e, t, n) {
	let r = n === "synonyms" ? bt : xt, i = /* @__PURE__ */ new Set();
	return e.shuffle(r.map((e) => [e.word, e.match])).filter(([e, t]) => i.has(e) || i.has(t) ? !1 : (i.add(e), i.add(t), !0)).slice(0, t);
}
function Ut(e, t) {
	let n = /* @__PURE__ */ new Set(), r = [];
	for (; r.length < t;) {
		let t = e.int(2, 12), i = e.int(2, 12);
		n.has(t * i) || (n.add(t * i), r.push([`${t} × ${i}`, String(t * i)]));
	}
	return r;
}
var Wt = class extends z {
	static widgetName = "match-game";
	static get observedAttributes() {
		return [
			...z.observedAttributes,
			"set",
			"pairs"
		];
	}
	pairs = [];
	left = [];
	right = [];
	picked = null;
	matched = /* @__PURE__ */ new Set();
	tries = 0;
	render() {
		let e = this.attr("set", "fractions"), t = this.intAttr("pairs", 6, 3, 10), n = Ae(Date.now() >>> 0);
		this.pairs = e === "multiplication" ? Ut(n, t) : e === "synonyms" || e === "antonyms" ? Ht(n, t, e) : Vt(n, t), this.left = n.shuffle(this.pairs.map((e) => e[0])), this.right = n.shuffle(this.pairs.map((e) => e[1])), this.picked = null, this.matched.clear(), this.tries = 0, this.draw();
	}
	headingText() {
		let e = this.attr("set", "fractions");
		return e === "multiplication" ? "Match the times-table facts" : e === "synonyms" ? "Match words with similar meanings" : e === "antonyms" ? "Match the opposites" : "Match fractions, decimals and percents";
	}
	draw(e = "") {
		let t = this.matched.size === this.pairs.length, n = (e, t) => {
			let n = t === "l" ? this.matched.has(e) : this.pairs.some((t) => t[1] === e && this.matched.has(t[0]));
			return R`<button type="button" class="tile ${n ? "done" : ""}" data-side="${t}" data-v="${e}" aria-pressed="${this.picked === e && t === "l" ? "true" : "false"}" ${n ? "disabled" : ""}>${e}</button>`;
		};
		this.paint(R`<section class="card" aria-labelledby="mg-t"><h2 id="mg-t">${this.headingText()}</h2>
        <p class="sub">Choose a card on the left, then its match on the right.</p>
        <div class="board"><div class="col">${this.left.map((e) => n(e, "l"))}</div><div class="col">${this.right.map((e) => n(e, "r"))}</div></div>
        <p class="msg" role="status" aria-live="polite">${t ? `All matched in ${this.tries} tries!` : e}</p>
        <div class="actions"><button type="button" class="ghost again">${t ? "Play again" : "New cards"}</button></div>${this.footer()}</section>`, ".board{display:grid;grid-template-columns:1fr 1fr;gap:12px} .col{display:grid;gap:8px} .tile{background:var(--ts-surface);color:var(--ts-ink);border:1px solid var(--ts-line);border-radius:10px;font-size:1.05rem} .tile[aria-pressed=\"true\"]{box-shadow:inset 0 0 0 2px var(--ts-accent);border-color:var(--ts-accent)} .tile.done{background:var(--ts-soft);color:var(--ts-good);opacity:1} .msg{min-height:1.5em;font-weight:600}"), this.$$(".tile").forEach((e) => e.addEventListener("click", () => this.pick(e.dataset.side, e.dataset.v ?? ""))), this.$(".again").addEventListener("click", () => this.render());
	}
	pick(e, t) {
		if (e === "l") return this.picked = t, this.draw();
		if (!this.picked) return this.draw("Pick a card on the left first.");
		this.tries++;
		let n = this.pairs.find((e) => e[0] === this.picked);
		if (n && n[1] === t) return this.matched.add(n[0]), this.picked = null, this.draw(`Yes! ${n[0]} matches ${n[1]}.`);
		this.draw("Not a match. Try another card.");
	}
};
function Gt() {
	B("ts-match-game", Wt);
}
// src/multiplication.ts
var Kt = class extends z {
	static widgetName = "multiplication-table";
	static get observedAttributes() {
		return [...z.observedAttributes, "size"];
	}
	render() {
		let e = this.intAttr("size", 12, 5, 20), t = Array.from({ length: e }, (e, t) => t + 1);
		this.paint(R`<section class="card" aria-labelledby="mt-t"><h2 id="mt-t">Multiplication table</h2>
        <p class="sub">Hover over or tab to a square to see the fact. The row and column light up.</p>
        <p class="fact" role="status" aria-live="polite">Pick a square</p>
        <div class="wrap"><table class="grid"><caption class="sr">Multiplication table 1 to ${e}</caption>
          <thead><tr><th scope="col">×</th>${t.map((e) => R`<th scope="col" data-c="${e}">${e}</th>`)}</tr></thead>
          <tbody>${t.map((e) => R`<tr><th scope="row" data-r="${e}">${e}</th>${t.map((t) => R`<td tabindex="0" data-r="${e}" data-c="${t}" aria-label="${e} times ${t} equals ${e * t}">${e * t}</td>`)}</tr>`)}</tbody>
        </table></div>${this.footer()}</section>`, ".wrap{overflow:auto} .grid{font-variant-numeric:tabular-nums;text-align:center} .grid th,.grid td{text-align:center;padding:6px;min-width:34px;border:1px solid var(--ts-line)} .grid thead th,.grid tbody th{background:var(--ts-soft)} .grid td{cursor:pointer} .grid .on{background:color-mix(in srgb,var(--ts-accent) 14%,transparent)} .grid .hit{background:var(--ts-accent);color:var(--ts-accent-ink);font-weight:700} .fact{font-size:1.3rem;font-weight:700;min-height:1.6em;margin:0 0 10px}");
		let n = this.$(".fact"), r = (e) => {
			let t = e.dataset.r, r = e.dataset.c;
			this.$$(".on,.hit").forEach((e) => e.classList.remove("on", "hit")), this.$$(`[data-r="${t}"]`).forEach((e) => e.classList.add("on")), this.$$(`[data-c="${r}"]`).forEach((e) => e.classList.add("on")), e.classList.add("hit"), n.textContent = `${t} × ${r} = ${Number(t) * Number(r)}`;
		};
		this.$$("td").forEach((e) => {
			e.addEventListener("mouseenter", () => r(e)), e.addEventListener("focus", () => r(e)), e.addEventListener("click", () => r(e));
		});
	}
}, qt = "ts-multiplication-progress-v1";
function Jt() {
	try {
		return JSON.parse(globalThis.localStorage?.getItem(qt) ?? "{}");
	} catch {
		return {};
	}
}
function Yt(e) {
	try {
		globalThis.localStorage?.setItem(qt, JSON.stringify(e));
	} catch {}
}
function Xt(e, t) {
	let n = [
		0,
		1,
		10,
		2,
		5,
		11,
		9,
		4
	].find((n) => n === e || n === t) ?? Math.min(e, t), r = n === e ? t : e;
	if (n === 0) return "Anything times 0 is 0.";
	if (n === 1) return `Anything times 1 stays the same: ${r}.`;
	if (n === 10) return `Times 10: put a zero on the end, ${r * 10}.`;
	if (n === 2) return `Times 2 is doubling: ${r} + ${r} = ${2 * r}.`;
	if (n === 5) return `Times 5 is half of times 10: ${r} × 10 = ${r * 10}, half is ${5 * r}.`;
	if (n === 11 && r <= 9) return `${r} × 11: write the digit twice, ${r}${r}.`;
	if (n === 9) return `Times 9 is times 10 minus one lot: ${r * 10} − ${r} = ${9 * r}.`;
	if (n === 4) return `Times 4 is double, then double again: ${r} → ${2 * r} → ${4 * r}.`;
	let [i, a] = e <= t ? [e, t] : [t, e];
	return `Use a fact you know: ${i} × ${a - 1} = ${i * (a - 1)}, then add one more ${i}: ${i * a}.`;
}
var Zt = class extends z {
	static widgetName = "multiplication-practice";
	static get observedAttributes() {
		return [
			...z.observedAttributes,
			"tables",
			"count"
		];
	}
	queue = [];
	pos = 0;
	score = 0;
	tables() {
		let e = this.attr("tables", "2,3,4,5,6,7,8,9,10,11,12").split(",").map((e) => Number.parseInt(e, 10)).filter((e) => e >= 0 && e <= 20);
		return e.length ? [...new Set(e)] : [
			2,
			3,
			4,
			5
		];
	}
	render() {
		let e = this.tables(), t = Jt();
		this.paint(R`<section class="card" aria-labelledby="mp-t"><h2 id="mp-t">Times tables practice</h2>
        <p class="sub">Pick the tables to practise. Your progress stays on this device only.</p>
        <fieldset class="tables"><legend class="sr">Tables</legend>${Array.from({ length: 11 }, (e, t) => t + 2).map((t) => R`<label class="pill"><input type="checkbox" value="${t}" ${e.includes(t) ? "checked" : ""}> ${t}×</label>`)}</fieldset>
        <div class="actions"><button type="button" class="start">Start practice</button><button type="button" class="ghost clear">Clear my progress</button></div>
        <table class="stats"><thead><tr><th scope="col">Table</th><th scope="col">Right</th><th scope="col">To review</th></tr></thead><tbody>
          ${Object.keys(t).length ? Object.entries(t).sort((e, t) => Number(e[0]) - Number(t[0])).map(([e, t]) => R`<tr><td>${e}×</td><td>${t.right}</td><td>${t.wrong}</td></tr>`) : R`<tr><td colspan="3">No practice saved yet.</td></tr>`}
        </tbody></table>
        ${this.footer()}</section>`, ".tables{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px} .pill{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--ts-line);border-radius:999px;padding:8px 12px;font-weight:600;min-height:44px;margin:0} .pill input{width:auto;min-height:0} .stats{margin-top:16px}"), this.$(".start").addEventListener("click", () => {
			let t = this.$$(".tables input:checked").map((e) => Number(e.value));
			this.begin(t.length ? t : e);
		}), this.$(".clear").addEventListener("click", () => {
			try {
				globalThis.localStorage?.removeItem(qt);
			} catch {}
			this.render();
		});
	}
	begin(e) {
		let t = Ae(Date.now() >>> 0), n = this.intAttr("count", 20, 5, 100);
		this.queue = Array.from({ length: n }, () => [t.pick(e), t.int(1, 12)]), this.pos = 0, this.score = 0, this.ask();
	}
	ask() {
		let e = this.queue[this.pos];
		if (!e) return this.done();
		let [t, n] = e;
		this.paint(R`<section class="card" aria-labelledby="mp-t"><h2 id="mp-t">Times tables practice</h2>
        <div class="meta"><span>${this.pos + 1} of ${this.queue.length}</span><span>${this.score} right</span></div>
        <div class="progress" aria-hidden="true"><span style="width:${this.pos / this.queue.length * 100}%"></span></div>
        <form novalidate><p class="prompt"><label for="mp-a">${t} × ${n} =</label></p>
        <input id="mp-a" inputmode="numeric" autocomplete="off" pattern="[0-9]*">
        <div class="actions"><button type="submit">Check</button><button type="button" class="ghost stop">Stop</button></div></form>
        <div class="fb" role="status" aria-live="polite"></div>${this.footer()}</section>`);
		let r = this.$("#mp-a");
		r.focus({ preventScroll: !0 });
		let i = !1;
		this.$(".stop").addEventListener("click", () => this.done()), this.$("form").addEventListener("submit", (e) => {
			if (e.preventDefault(), i) return this.pos++, this.ask();
			if (!r.value.trim()) return;
			i = !0;
			let a = Number(r.value.trim()) === t * n, o = Jt(), s = String(t);
			o[s] = {
				right: (o[s]?.right ?? 0) + +!!a,
				wrong: (o[s]?.wrong ?? 0) + +!a
			}, Yt(o), a && this.score++, this.$(".fb").innerHTML = (a ? R`<p class="good">Correct! ${t} × ${n} = ${t * n}</p>` : R`<p class="bad">${t} × ${n} = ${t * n}</p><p>${Xt(t, n)}</p>`).value, this.$("button[type=\"submit\"]").textContent = "Next";
		});
	}
	done() {
		let e = Math.max(this.pos, 1);
		this.paint(R`<section class="card"><h2>Times tables practice</h2><p class="score big" role="status">${this.score} right</p>
      <p>${this.score / e >= .8 ? "Excellent! Try adding a harder table." : "Nice work. Practise the ones you missed again tomorrow."}</p>
      <div class="actions"><button type="button" class="again">Back to tables</button></div>${this.footer()}</section>`), this.$(".again").addEventListener("click", () => this.render());
	}
};
function Qt() {
	B("ts-multiplication-table", Kt), B("ts-multiplication-practice", Zt);
}
// src/practice.ts
var $t = "\n.feedback { margin-top: 12px; min-height: 1.5em; }\n.solution { margin-top: 10px; }\n.passage { background: var(--ts-soft); border-radius: 10px; padding: 14px 16px; line-height: 1.6; max-height: 320px; overflow: auto; margin-bottom: 14px; }\n.passage p { margin: 0 0 10px; }\n.stars { letter-spacing: 2px; }\n.score { font-size: 1.4rem; font-weight: 700; }\n", en = class extends z {
	static get observedAttributes() {
		return [
			...z.observedAttributes,
			"count",
			"difficulty",
			"seed",
			"mode",
			"topic",
			"topics",
			"grade",
			"activity",
			"variant",
			"passage"
		];
	}
	questions = [];
	index = 0;
	correct = 0;
	streak = 0;
	answered = !1;
	passageHtml() {
		return "";
	}
	seed() {
		let e = this.getAttribute("seed");
		if (e) return C(e);
		let t = /* @__PURE__ */ new Uint32Array(1);
		return globalThis.crypto.getRandomValues(t), t[0];
	}
	render() {
		let e = this.intAttr("count", 10, 1, 50), t = this.intAttr("difficulty", 2, 1, 3);
		try {
			this.questions = this.build(this.seed(), e, t);
		} catch (e) {
			this.paint(R`<section class="card"><h2>${this.headingText()}</h2><p class="error" role="alert">${e instanceof Error ? e.message : "This practice could not start."}</p>${this.footer()}</section>`);
			return;
		}
		this.index = 0, this.correct = 0, this.streak = 0, this.show();
	}
	show() {
		let e = this.questions[this.index];
		if (!e) return this.finish();
		this.answered = !1;
		let t = this.questions.length, n = this.getAttribute("mode") === "game", r = e.kind === "choice" ? R`<div class="choices" role="group" aria-label="Answer choices">${(e.choices ?? []).map((e) => R`<button type="button" class="choice" aria-pressed="false" data-value="${e}">${e}</button>`)}</div>` : R`<label for="qa" class="sr">Your answer</label><input id="qa" name="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer">${e.hint ? R`<p class="sub" style="margin:6px 0 0">${e.hint}</p>` : ""}`;
		this.paint(R`<section class="card" aria-labelledby="qt">
        <h2 id="qt">${this.headingText()}</h2><p class="sub">${this.subtitle()}</p>
        <div class="meta"><span>Question ${this.index + 1} of ${t}</span><span>${n ? R`Streak: <strong>${this.streak}</strong>` : R`${this.correct} correct`}</span></div>
        <div class="progress" aria-hidden="true"><span style="width:${this.index / t * 100}%"></span></div>
        ${at(this.passageHtml())}
        <form novalidate>
          <p class="prompt" id="qp">${e.prompt}</p>
          ${r}
          <div class="actions"><button type="submit" class="check">Check answer</button><button type="button" class="ghost skip">Show answer</button></div>
        </form>
        <div class="feedback" role="status" aria-live="polite"></div>
        ${this.footer()}
      </section>`, $t);
		let i = this.$("form"), a = "";
		this.$$(".choice").forEach((e) => e.addEventListener("click", () => {
			this.$$(".choice").forEach((e) => e.setAttribute("aria-pressed", "false")), e.setAttribute("aria-pressed", "true"), a = e.dataset.value ?? "";
		})), i.addEventListener("submit", (t) => {
			if (t.preventDefault(), this.answered) return this.next();
			let n = e.kind === "choice" ? a : this.$("#qa")?.value ?? "";
			this.grade(e, n, !1);
		}), this.$(".skip").addEventListener("click", () => this.answered ? this.next() : this.grade(e, "", !0)), this.$("#qa")?.focus({ preventScroll: !0 });
	}
	grade(e, t, n) {
		let r = this.$(".feedback");
		if (!n && !t.trim()) {
			r.innerHTML = R`<span class="bad">Type or choose an answer first.</span>`.value;
			return;
		}
		let i = n ? {
			correct: !1,
			feedback: "Here is the answer."
		} : ke(e, t);
		!n && !i.correct && "almost" in i && i.almost ? r.innerHTML = R`<span class="bad">${i.feedback}</span>`.value : (this.answered = !0, i.correct ? (this.correct++, this.streak++) : this.streak = 0, r.innerHTML = R`<p class="${i.correct ? "good" : "bad"}">${i.correct ? "Correct!" : n ? "Answer:" : "Not quite."} ${i.correct ? "" : R`The answer is <strong>${e.answer}</strong>.`}</p>
      <details class="solution" ${i.correct ? "" : "open"}><summary>How to solve it</summary><ol class="steps">${e.solution.map((e) => R`<li>${e.text}${e.math ? R`<br><span class="math">${e.math}</span>` : ""}</li>`)}</ol></details>`.value, this.$(".check").textContent = this.index + 1 < this.questions.length ? "Next question" : "See my score", this.$(".skip").hidden = !0, this.$$(".choice").forEach((e) => e.setAttribute("disabled", "")), this.$(".check").focus({ preventScroll: !0 }));
	}
	next() {
		this.index++, this.show();
	}
	finish() {
		let e = this.questions.length, t = e ? Math.round(this.correct / e * 100) : 0, n = t >= 80 ? "Great work! You're ready for something harder." : t >= 50 ? "Good effort. A little more practice will make this secure." : "Keep going. Try the worked solutions, then practise again.";
		this.paint(R`<section class="card" aria-labelledby="qt"><h2 id="qt">${this.headingText()}</h2>
        <p class="score" role="status">${this.correct} out of ${e} (${t}%)</p>
        <p>${n}</p>
        <div class="actions"><button type="button" class="again">Practise again</button></div>
        ${this.footer()}</section>`, $t), this.$(".again").addEventListener("click", () => {
			this.removeAttribute("seed"), this.render();
		}), this.dispatchEvent(new CustomEvent("ts-complete", {
			detail: {
				correct: this.correct,
				total: e
			},
			bubbles: !0,
			composed: !0
		}));
	}
}, tn = class extends en {
	static widgetName = "math-practice";
	topicList() {
		let e = (this.getAttribute("topics") ?? this.getAttribute("topic") ?? "").split(",").map((e) => e.trim()).filter(Boolean);
		if (e.length) {
			let t = e.filter((e) => !Qe(e));
			if (t.length) throw Error(`Unknown topic: ${t.join(", ")}`);
			return e;
		}
		return $e(this.intAttr("grade", 4, 0, 12)).map((e) => e.id);
	}
	headingText() {
		return this.getAttribute("heading") ?? "Math practice";
	}
	subtitle() {
		return "Answer each question, then check the worked solution.";
	}
	build(e, t, n) {
		return tt({
			topics: this.topicList(),
			count: t,
			seed: e,
			difficulty: n
		});
	}
}, nn = class extends tn {
	static widgetName = "algebra-practice";
	topicList() {
		return [
			"one-step-equations",
			"two-step-equations",
			"multi-step-equations",
			"inequalities",
			"expand-binomials",
			"factor-quadratics"
		];
	}
	headingText() {
		return this.getAttribute("heading") ?? "Algebra practice";
	}
}, rn = class extends tn {
	static widgetName = "daily-challenge";
	seed() {
		return C(`daily:${dt()}:${this.getAttribute("grade") ?? "4"}`);
	}
	headingText() {
		return this.getAttribute("heading") ?? "Daily math challenge";
	}
	subtitle() {
		let e = this.intAttr("grade", 4, 0, 12);
		return `Today's question for ${e === 0 ? "Kindergarten" : `Grade ${e}`}. Come back tomorrow for a new one.`;
	}
	build(e, t, n) {
		return tt({
			topics: this.topicList(),
			count: 1,
			seed: e,
			difficulty: n
		});
	}
}, an = class extends en {
	static widgetName = "english-practice";
	activities() {
		return (this.getAttribute("activity") ?? "grammar-usage").split(",").map((e) => e.trim()).filter(Boolean);
	}
	headingText() {
		return this.getAttribute("heading") ?? "English practice";
	}
	subtitle() {
		return "Choose an answer, then read why it is right.";
	}
	build(e, t, n) {
		let r = this.getAttribute("variant") === "en-GB" ? "en-GB" : "en-US";
		return Rt({
			activities: this.activities(),
			count: t,
			seed: e,
			difficulty: n,
			variant: r
		});
	}
}, on = class extends an {
	static widgetName = "grammar-quiz";
	activities() {
		return ["grammar-usage", "parts-of-speech"];
	}
	headingText() {
		return this.getAttribute("heading") ?? "Grammar quiz";
	}
}, sn = class extends an {
	static widgetName = "vocabulary-practice";
	activities() {
		return ["synonyms", "antonyms"];
	}
	headingText() {
		return this.getAttribute("heading") ?? "Vocabulary practice";
	}
}, cn = class extends en {
	static widgetName = "reading-quiz";
	passageId() {
		let e = this.getAttribute("passage");
		return e ? U(e).id : (jt(this.intAttr("grade", 3, 0, 8))[0] ?? At[0])?.id;
	}
	variant() {
		return this.getAttribute("variant") === "en-GB" ? "en-GB" : "en-US";
	}
	headingText() {
		return `Reading: ${U(this.passageId()).title}`;
	}
	subtitle() {
		return "Read the text, then answer the questions. You can scroll back to the text at any time.";
	}
	passageHtml() {
		return R`<div class="passage" tabindex="0" aria-label="Reading passage">${Bt(U(this.passageId()), this.variant()).split(/\n\n+/).map((e) => R`<p>${e}</p>`)}</div>`.value;
	}
	build() {
		return zt(U(this.passageId()), this.variant());
	}
};
function ln() {
	B("ts-math-practice", tn), B("ts-algebra-practice", nn), B("ts-daily-challenge", rn), B("ts-english-practice", an), B("ts-grammar-quiz", on), B("ts-vocabulary-practice", sn), B("ts-reading-quiz", cn);
}
// ../curriculum/src/systems.ts
var G = (e, t) => Array.from({ length: t - e + 1 }, (t, n) => e + n), un = (e) => e <= 5 ? "Elementary school" : e <= 8 ? "Middle school" : "High school", dn = (e) => e === 0 ? "Early Years Foundation Stage (Reception)" : e <= 2 ? "Key Stage 1" : e <= 6 ? "Key Stage 2" : e <= 9 ? "Key Stage 3" : e <= 11 ? "Key Stage 4 (GCSE)" : "Sixth form / Key Stage 5 (A level)", fn = (e) => e <= 6 ? "Primary" : e <= 10 ? "Secondary (Years 7–10)" : "Senior secondary (Years 11–12)", K = {
	us: {
		id: "us",
		name: "United States (K–12)",
		countries: ["United States", "American-curriculum schools worldwide (including the UAE)"],
		notes: "Kindergarten then Grades 1–12. Many states use standards based on the Common Core State Standards; others use their own. School structure (elementary, middle, high) varies by district.",
		grades: G(0, 12).map((e) => ({
			system: "us",
			code: e === 0 ? "K" : `G${e}`,
			label: e === 0 ? "Kindergarten" : `Grade ${e}`,
			typicalAgeStart: e + 5,
			usGradeByAge: e,
			stage: un(e)
		})),
		sources: ["ccss-math", "ccss-ela"]
	},
	england: {
		id: "england",
		name: "England (National Curriculum)",
		countries: ["England", "British-curriculum schools worldwide (including the UAE)"],
		notes: "Reception then Years 1–13. Key Stage 1 = Years 1–2, Key Stage 2 = Years 3–6, Key Stage 3 = Years 7–9, Key Stage 4 = Years 10–11 (GCSE), sixth form = Years 12–13 (A level). Children in Year N are about the same age as US Grade N−1. Scotland, Wales and Northern Ireland have their own systems.",
		grades: G(0, 13).map((e) => ({
			system: "england",
			code: e === 0 ? "R" : `Y${e}`,
			label: e === 0 ? "Reception" : `Year ${e}`,
			typicalAgeStart: e + 4,
			usGradeByAge: e - 1,
			stage: dn(e)
		})),
		sources: [
			"england-maths",
			"england-english",
			"gcse-maths"
		]
	},
	canada: {
		id: "canada",
		name: "Canada (provincial curricula)",
		countries: ["Canada"],
		notes: "Education is run by each province and territory, so curricula differ. Most use Kindergarten and Grades 1–12 (Ontario also has Junior Kindergarten). Quebec's structure differs (secondary 1–5, then CEGEP). Grade N is about the same age as US Grade N.",
		grades: G(0, 12).map((e) => ({
			system: "canada",
			code: e === 0 ? "K" : `G${e}`,
			label: e === 0 ? "Kindergarten" : `Grade ${e}`,
			typicalAgeStart: e + 5,
			usGradeByAge: e,
			stage: e <= 6 ? "Elementary" : e <= 8 ? "Intermediate / middle" : "Secondary"
		})),
		sources: ["ontario-math", "bc-math"]
	},
	australia: {
		id: "australia",
		name: "Australia (Australian Curriculum)",
		countries: ["Australia"],
		notes: "Foundation then Years 1–12. The Foundation year has different names by state: Kindergarten (NSW, ACT), Prep (QLD, VIC, TAS), Pre-primary (WA), Reception (SA) and Transition (NT). The Australian Curriculum covers Foundation to Year 10; senior secondary certificates are set by each state. NAPLAN tests literacy and numeracy in Years 3, 5, 7 and 9. Year N is about the same age as US Grade N, though the school year starts in late January or February.",
		grades: G(0, 12).map((e) => ({
			system: "australia",
			code: e === 0 ? "F" : `Y${e}`,
			label: e === 0 ? "Foundation" : `Year ${e}`,
			typicalAgeStart: e + 5,
			usGradeByAge: e,
			stage: fn(e)
		})),
		sources: ["australian-curriculum", "naplan"]
	},
	ib: {
		id: "ib",
		name: "International Baccalaureate (PYP, MYP, DP)",
		countries: ["IB World Schools worldwide (including the UAE)"],
		notes: "Primary Years Programme (ages 3–12), Middle Years Programme (ages 11–16, MYP years 1–5) and Diploma Programme (ages 16–19, two years). Schools map IB years onto local grades in their own way.",
		grades: [
			...G(0, 5).map((e) => ({
				system: "ib",
				code: `PYP-${e === 0 ? "K" : e}`,
				label: `PYP (${e === 0 ? "Kindergarten age" : `Grade ${e} age`})`,
				typicalAgeStart: e + 5,
				usGradeByAge: e,
				stage: "Primary Years Programme"
			})),
			...G(1, 5).map((e) => ({
				system: "ib",
				code: `MYP${e}`,
				label: `MYP year ${e}`,
				typicalAgeStart: e + 10,
				usGradeByAge: e + 5,
				stage: "Middle Years Programme"
			})),
			{
				system: "ib",
				code: "DP1",
				label: "Diploma Programme year 1",
				typicalAgeStart: 16,
				usGradeByAge: 11,
				stage: "Diploma Programme"
			},
			{
				system: "ib",
				code: "DP2",
				label: "Diploma Programme year 2",
				typicalAgeStart: 17,
				usGradeByAge: 12,
				stage: "Diploma Programme"
			}
		],
		sources: ["ib-programmes"]
	}
}, q = (e, t, n, r, i, a = []) => ({
	id: e,
	subject: "math",
	title: t,
	strand: n,
	usGrades: r,
	ccss: i,
	prerequisites: a,
	practice: {
		package: "@taleemsquare/math-engine",
		id: e
	},
	review: "original-mapping"
}), J = (e, t, n, r, i, a = []) => ({
	id: e,
	subject: "english",
	title: t,
	strand: n,
	usGrades: r,
	ccss: i,
	prerequisites: a,
	practice: {
		package: "@taleemsquare/english-tools",
		id: e
	},
	review: "original-mapping"
}), pn = [
	q("count-on", "Counting on and back", "counting-and-place-value", [0, 1], ["K.CC"]),
	q("compare-numbers", "Comparing numbers", "counting-and-place-value", [0, 2], [
		"K.CC",
		"1.NBT",
		"2.NBT"
	], ["count-on"]),
	q("add-within-10", "Adding within 10", "addition-and-subtraction", [0, 1], ["K.OA"], ["count-on"]),
	q("add-within-20", "Adding within 20", "addition-and-subtraction", [1, 2], ["1.OA", "2.OA"], ["add-within-10"]),
	q("subtract-within-20", "Subtracting within 20", "addition-and-subtraction", [1, 2], ["1.OA", "2.OA"], ["add-within-20"]),
	q("shapes-properties", "Properties of 2D shapes", "geometry", [1, 3], [
		"K.G",
		"1.G",
		"2.G"
	], ["count-on"]),
	q("place-value", "Place value", "counting-and-place-value", [1, 4], [
		"1.NBT",
		"2.NBT",
		"4.NBT"
	], ["compare-numbers"]),
	q("number-patterns", "Number patterns", "functions-and-sequences", [1, 4], ["3.OA", "4.OA"], ["add-within-20"]),
	q("add-two-digit", "Adding two-digit numbers", "addition-and-subtraction", [2, 3], ["2.NBT"], ["add-within-20", "place-value"]),
	q("subtract-two-digit", "Subtracting two-digit numbers", "addition-and-subtraction", [2, 3], ["2.NBT"], ["subtract-within-20", "place-value"]),
	q("elapsed-time", "Telling time and elapsed time", "measurement", [2, 4], ["2.MD", "3.MD"], ["add-within-20"]),
	q("money", "Money and change", "measurement", [2, 4], ["2.MD"], ["add-within-20", "place-value"]),
	q("add-subtract-three-digit", "Adding and subtracting within 1,000", "addition-and-subtraction", [3, 4], ["2.NBT", "3.NBT"], ["add-two-digit", "subtract-two-digit"]),
	q("rounding", "Rounding whole numbers", "counting-and-place-value", [3, 4], ["3.NBT", "4.NBT"], ["place-value"]),
	q("multiplication-facts", "Multiplication facts", "multiplication-and-division", [3, 4], ["3.OA"], ["number-patterns", "add-two-digit"]),
	q("division-facts", "Division facts", "multiplication-and-division", [3, 4], ["3.OA"], ["multiplication-facts"]),
	q("perimeter", "Perimeter", "geometry", [3, 4], ["3.MD"], ["add-two-digit"]),
	q("area-rectangles", "Area of rectangles and composite shapes", "geometry", [3, 5], ["3.MD", "4.MD"], ["multiplication-facts"]),
	q("equivalent-fractions", "Equivalent fractions", "fractions", [3, 4], ["3.NF", "4.NF"], ["multiplication-facts"]),
	q("compare-fractions", "Comparing fractions", "fractions", [3, 5], ["3.NF", "4.NF"], ["equivalent-fractions"]),
	q("fraction-of-amount", "Fractions of an amount", "fractions", [3, 5], ["4.NF", "5.NF"], ["division-facts"]),
	q("add-subtract-like-fractions", "Adding and subtracting like fractions", "fractions", [4, 4], ["4.NF"], ["equivalent-fractions"]),
	q("multiply-multi-digit", "Multi-digit multiplication", "multiplication-and-division", [4, 5], ["4.NBT", "5.NBT"], ["multiplication-facts", "place-value"]),
	q("mixed-improper", "Mixed numbers and improper fractions", "fractions", [4, 5], ["4.NF"], ["division-facts", "equivalent-fractions"]),
	q("decimal-place-value", "Decimal place value", "decimals-and-percentages", [4, 5], ["4.NF", "5.NBT"], ["place-value", "equivalent-fractions"]),
	q("long-division", "Long division", "multiplication-and-division", [4, 6], [
		"4.NBT",
		"5.NBT",
		"6.NS"
	], ["division-facts", "multiply-multi-digit"]),
	q("factors-multiples", "Factors and multiples", "number-theory", [4, 6], ["4.OA", "6.NS"], ["multiplication-facts", "division-facts"]),
	q("prime-numbers", "Prime and composite numbers", "number-theory", [4, 6], ["4.OA"], ["factors-multiples"]),
	q("simplify-fractions", "Simplifying fractions", "fractions", [4, 6], ["4.NF", "5.NF"], ["factors-multiples", "equivalent-fractions"]),
	q("unit-conversion", "Converting units of measure", "measurement", [4, 6], ["4.MD", "5.MD"], ["multiply-multi-digit", "decimal-place-value"]),
	q("angles", "Angles", "geometry", [4, 8], [
		"4.MD",
		"7.G",
		"8.G"
	], ["add-subtract-three-digit"]),
	q("add-unlike-fractions", "Adding fractions with unlike denominators", "fractions", [5, 6], ["5.NF"], [
		"add-subtract-like-fractions",
		"factors-multiples",
		"mixed-improper"
	]),
	q("subtract-unlike-fractions", "Subtracting fractions with unlike denominators", "fractions", [5, 6], ["5.NF"], ["add-unlike-fractions"]),
	q("multiply-fractions", "Multiplying fractions", "fractions", [5, 6], ["5.NF"], ["simplify-fractions", "fraction-of-amount"]),
	q("divide-fractions", "Dividing fractions", "fractions", [5, 7], ["5.NF", "6.NS"], ["multiply-fractions"]),
	q("decimal-add-subtract", "Adding and subtracting decimals", "decimals-and-percentages", [5, 6], ["5.NBT", "6.NS"], ["decimal-place-value"]),
	q("decimal-multiply-divide", "Multiplying and dividing decimals", "decimals-and-percentages", [5, 6], ["5.NBT", "6.NS"], ["decimal-add-subtract", "multiply-multi-digit"]),
	q("order-of-operations", "Order of operations", "algebra", [5, 7], ["5.OA", "6.EE"], ["multiply-multi-digit"]),
	q("volume", "Volume of prisms and cylinders", "geometry", [5, 8], ["5.MD", "8.G"], ["area-rectangles", "multiply-multi-digit"]),
	q("integers", "Operations with negative numbers", "number-theory", [6, 7], ["6.NS", "7.NS"], ["add-subtract-three-digit"]),
	q("fraction-decimal-percent", "Fractions, decimals and percentages", "decimals-and-percentages", [6, 7], ["6.RP", "7.NS"], ["decimal-place-value", "simplify-fractions"]),
	q("percent-of-number", "Percentage of a number", "decimals-and-percentages", [6, 7], ["6.RP"], ["fraction-decimal-percent"]),
	q("ratios", "Simplifying ratios", "ratio-and-proportion", [6, 7], ["6.RP"], ["simplify-fractions"]),
	q("unit-rate", "Unit rates", "ratio-and-proportion", [6, 7], ["6.RP"], ["long-division", "ratios"]),
	q("area-triangles-parallelograms", "Area of triangles, parallelograms and trapezoids", "geometry", [6, 7], ["6.G"], ["area-rectangles", "multiply-fractions"]),
	q("mean-median-mode-range", "Mean, median, mode and range", "statistics-and-probability", [6, 7], ["6.SP"], ["long-division"]),
	q("evaluate-expressions", "Evaluating expressions", "algebra", [6, 7], ["6.EE"], ["order-of-operations", "integers"]),
	q("one-step-equations", "One-step equations", "algebra", [6, 7], ["6.EE"], ["evaluate-expressions"]),
	q("exponents", "Exponents and powers", "number-theory", [6, 8], ["6.EE", "8.EE"], ["multiplication-facts", "order-of-operations"]),
	q("square-roots", "Square and cube roots", "number-theory", [7, 8], ["8.EE"], ["exponents"]),
	q("percent-change", "Percentage increase and decrease", "decimals-and-percentages", [7, 8], ["7.RP"], ["percent-of-number"]),
	q("proportions", "Solving proportions", "ratio-and-proportion", [7, 8], ["7.RP"], ["ratios", "one-step-equations"]),
	q("simple-interest", "Simple interest", "ratio-and-proportion", [7, 8], ["7.RP"], ["percent-of-number"]),
	q("circles", "Circumference and area of circles", "geometry", [7, 8], ["7.G"], ["decimal-multiply-divide", "area-rectangles"]),
	q("probability", "Probability", "statistics-and-probability", [7, 8], ["7.SP"], ["simplify-fractions", "multiply-fractions"]),
	q("two-step-equations", "Two-step equations", "algebra", [7, 8], ["7.EE"], ["one-step-equations", "integers"]),
	q("inequalities", "Solving inequalities", "algebra", [7, 9], ["7.EE", "A-REI"], ["two-step-equations"]),
	q("scientific-notation", "Scientific notation", "number-theory", [8, 9], ["8.EE"], ["exponents", "decimal-multiply-divide"]),
	q("pythagorean-theorem", "Pythagorean theorem", "geometry", [8, 9], ["8.G"], ["square-roots", "exponents"]),
	q("multi-step-equations", "Multi-step equations", "algebra", [8, 9], ["8.EE", "A-REI"], ["two-step-equations"]),
	q("linear-functions", "Linear functions", "functions-and-sequences", [8, 9], ["8.F", "F-IF"], ["two-step-equations", "evaluate-expressions"]),
	q("slope", "Slope of a line", "functions-and-sequences", [8, 9], ["8.EE", "8.F"], ["integers", "simplify-fractions"]),
	q("distance-midpoint", "Distance and midpoint", "geometry", [8, 10], ["8.G", "G-GPE"], ["pythagorean-theorem", "integers"]),
	q("systems-of-equations", "Systems of linear equations", "algebra", [8, 10], ["8.EE", "A-REI"], ["multi-step-equations", "linear-functions"]),
	q("sequences", "Arithmetic and geometric sequences", "functions-and-sequences", [8, 11], ["F-BF", "F-LE"], ["number-patterns", "linear-functions"]),
	q("expand-binomials", "Expanding brackets", "algebra", [9, 10], ["A-SSE", "A-APR"], ["multi-step-equations", "exponents"]),
	q("factor-quadratics", "Factoring quadratics", "algebra", [9, 10], ["A-SSE"], ["expand-binomials"]),
	q("quadratic-equations", "Solving quadratic equations", "algebra", [9, 11], ["A-REI", "A-SSE"], ["factor-quadratics"]),
	q("right-triangle-trig", "Right-triangle trigonometry", "trigonometry", [9, 11], ["G-SRT"], ["pythagorean-theorem", "proportions"]),
	q("exponential-growth", "Exponential growth and decay", "functions-and-sequences", [9, 12], ["F-LE", "A-SSE"], ["percent-change", "exponents"]),
	q("logarithms", "Logarithms", "functions-and-sequences", [10, 12], ["F-LE", "F-BF"], ["exponents", "exponential-growth"]),
	q("counting-principles", "Permutations and combinations", "statistics-and-probability", [10, 12], ["S-CP"], ["probability", "multiplication-facts"]),
	q("derivatives-power-rule", "Derivatives with the power rule", "calculus", [11, 12], [], [
		"exponents",
		"linear-functions",
		"slope"
	]),
	J("short-vowels", "Short vowel sounds", "phonics", [0, 1], ["RF.K", "RF.1"]),
	J("digraphs-and-blends", "Digraphs and blends", "phonics", [1, 2], ["RF.1", "RF.2"], ["short-vowels"]),
	J("magic-e", "Silent e (magic e)", "phonics", [1, 2], ["RF.1", "RF.2"], ["short-vowels"]),
	J("antonyms", "Antonyms", "vocabulary", [0, 10], ["L.K", "L.4"]),
	J("synonyms", "Synonyms", "vocabulary", [1, 10], ["L.1", "L.5"], ["antonyms"]),
	J("parts-of-speech", "Parts of speech", "grammar", [1, 8], [
		"L.1",
		"L.3",
		"L.5"
	]),
	J("grammar-usage", "Grammar and punctuation", "grammar", [1, 10], [
		"L.1",
		"L.2",
		"L.4",
		"L.7"
	], ["parts-of-speech"]),
	J("spelling", "Spelling", "spelling", [1, 9], [
		"L.2",
		"RF.2",
		"RF.3"
	], ["digraphs-and-blends", "magic-e"]),
	J("us-uk-spelling", "American and British spelling", "spelling", [3, 8], ["L.2"], ["spelling"])
], mn = new Map(pn.map((e) => [e.id, e]));
function Y(e) {
	let t = mn.get(e);
	if (!t) throw Error(`Unknown curriculum topic "${e}"`);
	return t;
}
function hn(e, t, n) {
	let r = K[e].grades.find((e) => e.code.toLowerCase() === t.toLowerCase());
	if (!r) throw Error(`Unknown grade "${t}" in ${e}`);
	let i = Math.max(0, Math.min(12, r.usGradeByAge));
	return pn.filter((e) => i >= e.usGrades[0] && i <= e.usGrades[1] && (!n || e.subject === n));
}
function gn(e) {
	let t = new Set(e), n = [], r = /* @__PURE__ */ new Map(), i = (e) => {
		if (r.get(e) !== "done") {
			if (r.get(e) === "visiting") throw Error(`Prerequisite cycle at "${e}"`);
			r.set(e, "visiting");
			for (let n of Y(e).prerequisites) t.has(n) && i(n);
			r.set(e, "done"), n.push(e);
		}
	};
	return [...e].sort((e, t) => Y(e).usGrades[0] - Y(t).usGrades[0]).forEach(i), n;
}
function _n(e) {
	return pn.filter((t) => t.prerequisites.includes(e));
}
// ../curriculum/src/planner.ts
var X = class extends Error {
	name = "PlanOptionsError";
}, vn = 864e5;
function yn(e, t) {
	let n = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	return new Date(n.getTime() + t * vn).toISOString().slice(0, 10);
}
function bn(e) {
	if (!K[e.system]) throw new X(`Unknown system "${e.system}"`);
	if (!Number.isInteger(e.weeks) || e.weeks < 1 || e.weeks > 52) throw new X("weeks must be 1 to 52");
	if (!Number.isInteger(e.daysPerWeek) || e.daysPerWeek < 1 || e.daysPerWeek > 7) throw new X("daysPerWeek must be 1 to 7");
	if (!Number.isInteger(e.minutesPerSession) || e.minutesPerSession < 10 || e.minutesPerSession > 120) throw new X("minutesPerSession must be 10 to 120");
	if (e.subjects.length === 0) throw new X("Choose at least one subject");
	if (e.startDate && !/^\d{4}-\d{2}-\d{2}$/.test(e.startDate)) throw new X("startDate must be YYYY-MM-DD");
}
function xn(e) {
	bn(e);
	let t = K[e.system].grades.find((t) => t.code.toLowerCase() === e.grade.toLowerCase());
	if (!t) throw new X(`Unknown grade "${e.grade}" for ${K[e.system].name}`);
	let n = e.reviewEvery ?? 6, r = Array.from({ length: e.weeks }, (t, n) => ({
		week: n + 1,
		...e.startDate ? { startDate: yn(e.startDate, n * 7) } : {},
		focus: "",
		sessions: []
	}));
	for (let i of e.subjects) {
		let a = hn(e.system, t.code, i).map((e) => e.id), o = K[e.system].grades.find((e) => e.usGradeByAge === t.usGradeByAge - 1), s = [...gn(e.includeReview !== !1 && o ? hn(e.system, o.code, i).map((e) => e.id).filter((e) => !a.includes(e)).slice(0, 3) : []), ...gn(a)];
		if (s.length === 0) continue;
		let c = r.filter((e) => !(n > 0 && e.week % n === 0)).length * e.daysPerWeek, l = Math.max(1, Math.floor(c / s.length)), u = [], d = 0, f = 0;
		for (let t of r) {
			let r = n > 0 && t.week % n === 0;
			for (let n = 1; n <= e.daysPerWeek; n++) {
				let a, o;
				if (r) {
					if (u.length === 0) continue;
					a = u[(t.week + n) % u.length], o = "review";
				} else a = s[d % s.length], o = f === 0 ? "learn" : f === l - 1 ? "check" : "practise", f++, f >= l && (u.includes(a) || u.push(a), f = 0, d++);
				t.sessions.push({
					day: n,
					...t.startDate ? { date: yn(t.startDate, n - 1) } : {},
					subject: i,
					topicId: a,
					topicTitle: Y(a).title,
					minutes: e.minutesPerSession,
					activity: o
				});
			}
		}
	}
	for (let e of r) {
		let t = [...new Set(e.sessions.filter((e) => e.activity !== "review").map((e) => e.topicTitle))];
		e.focus = e.sessions.length && e.sessions.every((e) => e.activity === "review") ? "Review week" : t.slice(0, 3).join(" · "), e.sessions.sort((e, t) => e.day - t.day || e.subject.localeCompare(t.subject));
	}
	return {
		title: `${t.label} ${e.subjects.map((e) => e === "math" ? "Math" : "English").join(" & ")} plan (${e.weeks} weeks)`,
		system: e.system,
		grade: t.code,
		gradeLabel: t.label,
		weeks: r,
		disclaimer: "This plan is generated from an open topic map and is a starting point only. It is not an accredited curriculum. Adjust the pace to your child, and check your local or school requirements."
	};
}
var Sn = (e) => {
	let t = String(e), n = /^[=+\-@\t\r]/.test(t) ? `'${t}` : t;
	return /[",\n]/.test(n) ? `"${n.replace(/"/g, "\"\"")}"` : n;
};
function Cn(e) {
	let t = [[
		"Week",
		"Day",
		"Date",
		"Subject",
		"Topic",
		"Activity",
		"Minutes"
	]];
	for (let n of e.weeks) for (let e of n.sessions) t.push([
		String(n.week),
		String(e.day),
		e.date ?? "",
		e.subject,
		e.topicTitle,
		e.activity,
		String(e.minutes)
	]);
	return t.map((e) => e.map(Sn).join(",")).join("\r\n");
}
function wn(e, t = {}) {
	let n = (t.startTime ?? "16:00").replace(":", ""), r = t.uidDomain ?? "k12-learning-tools.local", i = (e) => e.replace(/[\\;,]/g, (e) => `\\${e}`).replace(/\n/g, "\\n"), a = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//TaleemSquare//k12-learning-tools//EN",
		"CALSCALE:GREGORIAN"
	];
	for (let t of e.weeks) for (let o of t.sessions) {
		if (!o.date) throw new X("Add a startDate to the plan to export a calendar");
		let s = o.date.replace(/-/g, "");
		a.push("BEGIN:VEVENT", `UID:${e.grade}-${t.week}-${o.day}-${o.subject}@${r}`, `DTSTAMP:${s}T000000Z`, `DTSTART:${s}T${n}00`, `DURATION:PT${o.minutes}M`, `SUMMARY:${i(`${o.subject === "math" ? "Math" : "English"}: ${o.topicTitle} (${o.activity})`)}`, "END:VEVENT");
	}
	return a.push("END:VCALENDAR"), a.join("\r\n");
}
// ../assessment/src/blueprints.ts
var Tn = class extends Error {
	name = "BlueprintError";
};
function En(e) {
	return e === 0 ? "Kindergarten" : `Grade ${e}`;
}
var Dn = (e) => {
	let t = Y(e);
	return {
		id: e,
		label: t.title,
		source: t.subject === "math" ? "math" : "english"
	};
};
function On(e, t, n = "standard") {
	if (!Number.isInteger(t) || t < 0 || t > 12) throw new Tn("grade must be 0 (K) to 12");
	let r = n === "short" ? 6 : 10, i = pn.filter((n) => n.subject === e && t >= n.usGrades[0] && t <= n.usGrades[1]), a = pn.filter((n) => n.subject === e && n.usGrades[1] === t - 1).sort((e, t) => t.usGrades[0] - e.usGrades[0]), o = [
		...i.filter((e) => e.usGrades[0] === t),
		...i.filter((e) => e.usGrades[0] !== t),
		...a
	], s = [], c = Math.min(2, a.length);
	for (let e of a.slice(0, c)) s.push(Dn(e.id));
	for (let e of o) {
		if (s.length >= r) break;
		s.some((t) => t.id === e.id) || s.push(Dn(e.id));
	}
	if (e === "english" && t <= 8) {
		let e = jt(Math.max(t, 0))[0];
		e && s.push({
			id: e.id,
			label: `Reading: ${e.title}`,
			source: "passage"
		});
	}
	if (s.length === 0) throw new Tn(`No ${e} topics for ${En(t)}`);
	return {
		id: `${e}-grade-${t}-${n}`,
		title: `${En(t)} ${e === "math" ? "Math" : "English and Reading"} skills check`,
		subject: e,
		description: `Checks ${s.length} skills usually taught around ${En(t)}, including foundations from the year before.`,
		skills: s,
		itemsPerSkill: n === "short" ? 2 : 3,
		adaptive: !0,
		grade: t
	};
}
// ../assessment/src/parent-tools.ts
var kn = [
	{
		id: "homework",
		question: "How often does homework in this subject end in frustration or tears?",
		options: [
			{
				label: "Rarely or never",
				points: 0
			},
			{
				label: "Sometimes",
				points: 1
			},
			{
				label: "Most weeks",
				points: 2
			},
			{
				label: "Almost every time",
				points: 3
			}
		]
	},
	{
		id: "grades",
		question: "How have recent school reports or test results looked in this subject?",
		options: [
			{
				label: "At or above the expected level",
				points: 0
			},
			{
				label: "Slightly below in a few areas",
				points: 1
			},
			{
				label: "Below in several areas",
				points: 2
			},
			{
				label: "Well below, and falling further",
				points: 3
			}
		]
	},
	{
		id: "basics",
		question: "Does your child struggle with skills from earlier years (for example times tables, or reading common words)?",
		options: [
			{
				label: "No",
				points: 0
			},
			{
				label: "A little",
				points: 1
			},
			{
				label: "Quite a lot",
				points: 2
			},
			{
				label: "Yes, many earlier skills",
				points: 3
			}
		]
	},
	{
		id: "confidence",
		question: "How does your child talk about the subject?",
		options: [
			{
				label: "Positively or neutrally",
				points: 0
			},
			{
				label: "Some worry before tests",
				points: 1
			},
			{
				label: "Often says “I'm bad at this”",
				points: 2
			},
			{
				label: "Avoids it or gets very anxious",
				points: 3
			}
		]
	},
	{
		id: "teacher",
		question: "Has a teacher raised concerns about progress?",
		options: [
			{
				label: "No",
				points: 0
			},
			{
				label: "Mentioned it once",
				points: 1
			},
			{
				label: "Yes, more than once",
				points: 2
			},
			{
				label: "Yes, and suggested extra help",
				points: 3
			}
		]
	},
	{
		id: "duration",
		question: "How long have you noticed the difficulty?",
		options: [
			{
				label: "Not a concern",
				points: 0
			},
			{
				label: "A few weeks",
				points: 1
			},
			{
				label: "A term or semester",
				points: 2
			},
			{
				label: "A year or more",
				points: 3
			}
		]
	}
], Z = {
	teacher: {
		title: "Talk to the class teacher",
		cost: "free",
		description: "Ask which skills to focus on and whether the school offers catch-up groups, homework clubs or learning support."
	},
	home: {
		title: "Short home practice",
		cost: "free",
		description: "10–15 minutes, three or four times a week, on one skill at a time. Free printable worksheets and practice checks are enough to start."
	},
	library: {
		title: "Library and community programmes",
		cost: "free",
		description: "Many public libraries and community centres run free homework help or reading programmes."
	},
	peer: {
		title: "Study with a friend or sibling",
		cost: "free",
		description: "Explaining a topic to someone else is one of the best ways to learn it."
	}
}, An = [{
	title: "Small-group classes",
	cost: "varies",
	description: "Structured lessons with a few other students; lower cost per hour than one-to-one."
}, {
	title: "One-to-one tutoring (online or in person)",
	cost: "varies",
	description: "Lessons built around your child's gaps. Ask about qualifications, safety and safeguarding, progress reports and a trial or refund policy before committing."
}];
function jn(e, t = "math") {
	let n = 0, r = 0;
	for (let t of kn) {
		let i = e[t.id];
		if (i === void 0) continue;
		let a = t.options[i];
		if (!a) throw RangeError(`Invalid answer ${i} for "${t.id}"`);
		n += a.points, r += 3;
	}
	if (r === 0) throw RangeError("Answer at least one question");
	let i = n / r, a = e.teacher === 3, o = e.confidence === 3, s = i < .2 ? "on-track" : i < .45 ? "light-practice" : i < .7 ? "talk-to-school" : "structured-support";
	(a || o) && s === "on-track" && (s = "light-practice"), a && s === "light-practice" && (s = "talk-to-school");
	let c = {
		"on-track": {
			headline: "Your child seems to be on track",
			summary: `Nothing here suggests your child needs extra ${t} support right now. Keep encouraging curiosity and regular practice.`,
			options: [Z.home, Z.peer]
		},
		"light-practice": {
			headline: "A little extra practice at home may help",
			summary: "There are some signs of difficulty. Short, regular practice on the specific skills that feel hard usually helps. A free skills check can show where to start.",
			options: [
				Z.home,
				Z.teacher,
				Z.library
			]
		},
		"talk-to-school": {
			headline: "Talk to your child's teacher first",
			summary: "Several answers point to gaps that are worth discussing with the school. The teacher can tell you what support is already available and what to focus on at home.",
			options: [
				Z.teacher,
				Z.home,
				Z.library,
				An[0]
			]
		},
		"structured-support": {
			headline: "Structured support could make a real difference",
			summary: "Your answers suggest ongoing difficulty. Start with the school, and consider regular, structured help such as a school intervention group, a small group class or a tutor, alongside short home practice.",
			options: [
				Z.teacher,
				...An,
				Z.home
			]
		}
	};
	return {
		level: s,
		score: n,
		maxScore: r,
		...c[s],
		note: "This questionnaire gives general guidance only. It is not a test or a diagnosis. If you are worried about a possible learning difference, speak to the school or a qualified professional."
	};
}
var Q = (e) => Math.round(e * 100) / 100;
function Mn(e) {
	let { pricePerSession: t, sessionsPerWeek: n, minutesPerSession: r, weeksPerYear: i } = e;
	if (!(t >= 0) || !(n > 0) || !(r > 0) || !(i > 0 && i <= 52)) throw RangeError("Enter a price of 0 or more, at least one session a week, a session length, and 1 to 52 weeks a year");
	let a = t * n, o = e.oneOffFees ?? 0, s = a * i + o;
	return {
		perWeek: Q(a),
		perMonth: Q(s / 12),
		perYear: Q(s),
		perHour: Q(t / (r / 60)),
		sessionsPerYear: n * i,
		notes: [
			"Monthly cost is the yearly total spread over 12 months; providers that bill by calendar month may charge differently in months with five weeks.",
			"Compare hourly rates, not session prices, when session lengths differ.",
			"Ask what is included: progress reports, homework support, rescheduling and refunds."
		]
	};
}
function Nn(e) {
	let { monthlyBudget: t, pricePerSession: n } = e;
	if (!(t >= 0) || !(n > 0)) throw RangeError("Enter a budget of 0 or more and a price per session above 0");
	let r = Math.floor(t / n), i = Math.floor(r * 12 / 52);
	return {
		sessionsPerMonth: r,
		sessionsPerWeek: i,
		leftover: Q(t - r * n),
		suggestion: i >= 2 ? "Two sessions a week is a common rhythm for steady progress." : i === 1 ? "One session a week works well when paired with short practice at home between sessions." : "This budget covers fewer than one session a week. Free options (school support, home practice, library programmes) or small-group classes may stretch it further."
	};
}
var Pn = [
	{
		format: "Class teacher and school support",
		goodFor: [
			"Free",
			"Knows exactly what is taught in class",
			"Can arrange in-school interventions"
		],
		watchOutFor: ["Limited time per child", "Availability varies by school"]
	},
	{
		format: "Home practice with free resources",
		goodFor: [
			"Free or low cost",
			"Flexible timing",
			"Builds habits"
		],
		watchOutFor: ["Needs a parent's time and confidence", "Hard to spot the root cause of a gap"]
	},
	{
		format: "Learning apps",
		goodFor: ["Engaging practice", "Instant feedback"],
		watchOutFor: [
			"Quality varies",
			"Can become screen time without real learning",
			"Rarely explains misconceptions in depth"
		]
	},
	{
		format: "Small-group classes",
		goodFor: ["Lower cost per hour than one-to-one", "Learning alongside peers"],
		watchOutFor: ["Less personalised", "Pace is set for the group"]
	},
	{
		format: "Learning centres",
		goodFor: ["Structured programme", "Regular routine"],
		watchOutFor: [
			"Travel time",
			"Often fixed curriculum rather than your child's gaps",
			"Contracts or registration fees"
		]
	},
	{
		format: "One-to-one online tutoring",
		goodFor: [
			"Fully personalised",
			"No travel",
			"Flexible scheduling across time zones"
		],
		watchOutFor: [
			"Needs a reliable internet connection",
			"Check tutor vetting, safeguarding and recordings policy",
			"Costs more per hour than group options"
		]
	},
	{
		format: "One-to-one in-person tutoring",
		goodFor: ["Fully personalised", "Face-to-face rapport"],
		watchOutFor: [
			"Travel and scheduling",
			"Fewer tutors to choose from locally",
			"Check background checks"
		]
	}
], Fn = {
	secure: "At least 80% correct on 3 or more questions, with at least one correct at medium or hard difficulty.",
	developing: "At least 50% correct on 2 or more questions, but not yet secure.",
	needsPractice: "Fewer than 50% correct on 2 or more questions.",
	notEnoughEvidence: "Fewer than 2 questions answered for the skill (skipped questions do not count).",
	adaptive: "Each skill starts at medium difficulty. A correct answer moves the next question up one level (to hard at most); an incorrect answer moves it down one level (to easy at least)."
}, In = "This is a short practice check, not a standardised test, a school grade or a diagnosis of any learning difference. Results show how a child did on these questions today. Talk to your child's teacher about any concerns.";
function Ln(e, t, n) {
	if (e < 2) return "not-enough-evidence";
	let r = t / e;
	return r >= .8 && e >= 3 && n >= 2 ? "secure" : r >= .5 ? "developing" : "needs-practice";
}
function Rn(e, t) {
	if (e.source === "passage") return t === "secure" ? "Keep reading every day and talk about the main idea and the author's choices." : t === "needs-practice" ? "Read short texts together, stop to retell each paragraph, and find the sentence that supports each answer." : "Practise finding evidence in the text for each answer, and ask “how do you know?”.";
	let n = Y(e.id);
	if (t === "secure") {
		let t = _n(e.id)[0];
		return t ? `Ready to move on. A good next skill is “${t.title}”.` : "Secure. Keep it fresh with a few mixed questions each week.";
	}
	if (t === "needs-practice") {
		let e = n.prerequisites[0];
		return e ? `Revisit “${Y(e).title}” first, then practise “${n.title}” with worked examples, about 10 minutes three times a week.` : `Practise “${n.title}” with worked examples and objects or drawings, about 10 minutes three times a week.`;
	}
	return t === "developing" ? `Mostly there. A few short practice sessions on “${n.title}” should make it secure.` : `Answer a few more questions on “${n.title}” to get a clearer picture.`;
}
var zn = class e {
	blueprint;
	seed;
	slots;
	position = 0;
	records = [];
	level = /* @__PURE__ */ new Map();
	currentQuestion = null;
	constructor(e, t = Date.now()) {
		this.blueprint = e, this.seed = typeof t == "string" ? C(t) : t >>> 0, this.slots = [];
		for (let t of e.skills) if (t.source === "passage") zt(U(t.id)).forEach((e, n) => this.slots.push({
			skill: t,
			index: n,
			fixed: e
		}));
		else for (let n = 0; n < e.itemsPerSkill; n++) this.slots.push({
			skill: t,
			index: n
		});
	}
	get total() {
		return this.slots.length;
	}
	get answered() {
		return this.records.length;
	}
	get isComplete() {
		return this.position >= this.slots.length;
	}
	get currentPassageId() {
		let e = this.slots[this.position];
		return e?.skill.source === "passage" ? e.skill.id : null;
	}
	current() {
		if (this.isComplete) return null;
		if (this.currentQuestion) return this.currentQuestion;
		let e = this.slots[this.position];
		if (e.fixed) return this.currentQuestion = e.fixed, e.fixed;
		let t = this.blueprint.adaptive ? this.level.get(e.skill.id) ?? 2 : 2, n = je(this.seed, this.position);
		return this.currentQuestion = e.skill.source === "math" ? et(e.skill.id, {
			seed: n,
			difficulty: t
		}) : Lt(e.skill.id, {
			seed: n,
			difficulty: t
		}), this.currentQuestion;
	}
	answer(e) {
		let t = this.current();
		if (!t) throw Error("The check is already complete");
		let n = ke(t, e);
		return this.record(t, e, n.correct, !1), n;
	}
	skip() {
		let e = this.current();
		e && this.record(e, "", !1, !0);
	}
	record(e, t, n, r) {
		let i = this.slots[this.position];
		if (this.records.push({
			questionId: e.id,
			skill: i.skill.id,
			difficulty: e.difficulty,
			prompt: e.prompt,
			answer: e.answer,
			given: t,
			correct: n,
			skipped: r
		}), this.blueprint.adaptive && !r && i.skill.source !== "passage") {
			let e = this.level.get(i.skill.id) ?? 2;
			this.level.set(i.skill.id, n ? Math.min(3, e + 1) : Math.max(1, e - 1));
		}
		this.position++, this.currentQuestion = null;
	}
	get responses() {
		return this.records;
	}
	result() {
		let e = this.blueprint.skills.map((e) => {
			let t = this.records.filter((t) => t.skill === e.id && !t.skipped), n = t.filter((e) => e.correct).length, r = t.filter((e) => e.correct).reduce((e, t) => Math.max(e, t.difficulty), 0), i = Ln(t.length, n, r);
			return {
				skill: e.id,
				label: e.label,
				source: e.source,
				attempted: t.length,
				correct: n,
				accuracy: t.length ? n / t.length : 0,
				highestCorrectDifficulty: r,
				band: i,
				recommendation: Rn(e, i)
			};
		}), t = e.reduce((e, t) => e + t.attempted, 0), n = e.reduce((e, t) => e + t.correct, 0), r = e.filter((e) => e.band === "secure").map((e) => e.label), i = e.filter((e) => e.band === "needs-practice").map((e) => e.label), a = e.filter((e) => e.band === "developing").map((e) => e.label), o = [];
		return i.length && o.push(`Start with ${i.slice(0, 2).join(" and ")}: short, regular practice works better than long sessions.`), a.length && o.push(`Then firm up ${a.slice(0, 3).join(", ")}.`), r.length && o.push(`Celebrate the strengths: ${r.slice(0, 3).join(", ")}.`), !i.length && !a.length && r.length && o.push("Try the next grade's topics for a healthy challenge."), o.push("Share the results with your child's teacher if you have questions about progress at school."), {
			blueprintId: this.blueprint.id,
			title: this.blueprint.title,
			subject: this.blueprint.subject,
			grade: this.blueprint.grade,
			totalAttempted: t,
			totalCorrect: n,
			overallAccuracy: t ? n / t : 0,
			skills: e,
			strengths: r,
			needsPractice: i,
			nextSteps: o,
			scoring: Fn,
			disclaimer: In
		};
	}
	toJSON() {
		return {
			blueprint: this.blueprint,
			seed: this.seed,
			given: this.records.map((e) => ({
				input: e.given,
				skipped: e.skipped
			}))
		};
	}
	static fromJSON(t) {
		let n = new e(t.blueprint, t.seed);
		for (let e of t.given) {
			if (n.isComplete) break;
			e.skipped ? n.skip() : n.answer(e.input);
		}
		return n;
	}
}, Bn = {
	secure: "Secure",
	developing: "Developing",
	"needs-practice": "Needs practice",
	"not-enough-evidence": "Not enough answers yet"
}, Vn = {
	secure: "#15803d",
	developing: "#b45309",
	"needs-practice": "#b91c1c",
	"not-enough-evidence": "#64748b"
}, Hn = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, $ = (e) => e.replace(/[&<>"']/g, (e) => Hn[e]), Un = (e) => `${Math.round(e * 100)}%`;
function Wn(e) {
	return (e ?? []).filter((e) => {
		try {
			return new URL(e.url).protocol === "https:";
		} catch {
			return !1;
		}
	});
}
function Gn() {
	return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function Kn(e, t = {}) {
	let n = (t.learnerLabel ?? "Your child").trim().slice(0, 40) || "Your child", r = e.totalAttempted, i = r === 0 ? `${n} has not answered any questions yet.` : `${n} answered ${e.totalCorrect} of ${r} questions correctly (${Un(e.overallAccuracy)}). ` + (e.strengths.length ? `Strongest areas: ${e.strengths.slice(0, 3).join(", ")}. ` : "") + (e.needsPractice.length ? `Areas to practise: ${e.needsPractice.slice(0, 3).join(", ")}.` : "No skill was in the “needs practice” band.");
	return {
		title: e.title,
		learner: n,
		date: t.date ?? Gn(),
		summary: i,
		skills: e.skills.map((e) => ({
			label: e.label,
			score: e.attempted ? `${e.correct}/${e.attempted}` : "–",
			band: e.band,
			bandLabel: Bn[e.band],
			recommendation: e.recommendation
		})),
		strengths: e.strengths,
		needsPractice: e.needsPractice,
		nextSteps: e.nextSteps,
		resources: Wn(t.resources),
		resourcesHeading: t.resourcesHeading ?? "Helpful resources for parents",
		howScored: [
			e.scoring.secure,
			e.scoring.developing,
			e.scoring.needsPractice,
			e.scoring.adaptive
		],
		disclaimer: e.disclaimer,
		footer: t.footerText ?? ""
	};
}
function qn(e, t = {}) {
	let n = Kn(e, t), r = n.skills.map((e) => `<tr><td>${$(e.label)}</td><td class="num">${$(e.score)}</td><td><span class="band" style="--c:${Vn[e.band]}">${$(e.bandLabel)}</span></td><td>${$(e.recommendation)}</td></tr>`).join(""), i = (e) => e.length ? `<ul>${e.map((e) => `<li>${$(e)}</li>`).join("")}</ul>` : "<p>None yet.</p>", a = n.resources.length ? `<section><h2>${$(n.resourcesHeading)}</h2><ul>${n.resources.map((e) => `<li><a href="${$(e.url)}">${$(e.title)}</a>${e.description ? ` – ${$(e.description)}` : ""}</li>`).join("")}</ul></section>` : "";
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${$(n.title)} – report</title>
<style>
  @page { size: ${t.paper === "a4" ? "A4" : "letter"}; margin: 14mm; }
  body { font-family: "Helvetica Neue", Arial, sans-serif; color: #132a46; line-height: 1.5; max-width: 820px; margin: 0 auto; padding: 24px; }
  h1 { font-size: 22px; margin: 0 0 4px; } h2 { font-size: 16px; margin: 24px 0 8px; }
  .meta { color: #475569; font-size: 13px; }
  .summary { background: #eff6ff; border-left: 4px solid #2563eb; padding: 12px 16px; border-radius: 6px; margin: 16px 0; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th, td { text-align: left; padding: 8px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
  th { background: #f8fafc; } .num { white-space: nowrap; }
  .band { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; color: #fff; background: var(--c); white-space: nowrap; }
  .small { font-size: 12px; color: #475569; } footer { margin-top: 28px; font-size: 12px; color: #64748b; }
  a { color: #1d4ed8; }
</style>
</head>
<body>
<h1>${$(n.title)}</h1>
<p class="meta">${$(n.learner)} · ${$(n.date)}</p>
<p class="summary">${$(n.summary)}</p>
<section><h2>Skill by skill</h2>
<table><thead><tr><th scope="col">Skill</th><th scope="col">Correct</th><th scope="col">Result</th><th scope="col">What to do next</th></tr></thead><tbody>${r}</tbody></table></section>
<section><h2>Strengths</h2>${i(n.strengths)}</section>
<section><h2>Next steps</h2>${i(n.nextSteps)}</section>
${a}
<section><h2>How this was scored</h2><ul class="small">${n.howScored.map((e) => `<li>${$(e)}</li>`).join("")}</ul>
<p class="small"><strong>Please note:</strong> ${$(n.disclaimer)}</p></section>
${n.footer ? `<footer>${$(n.footer)}</footer>` : ""}
</body>
</html>`;
}
// ../worksheet-generator/src/worksheet.ts
var Jn = {
	1: "e",
	2: "m",
	3: "h",
	mixed: "x"
}, Yn = {
	1: "Easy",
	2: "Medium",
	3: "Hard",
	mixed: "Mixed (easy to hard)"
}, Xn = class extends Error {
	name = "WorksheetOptionsError";
};
function Zn() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return globalThis.crypto.getRandomValues(e), e[0];
}
function Qn(e) {
	let t = [...new Set(e.topics)];
	if (t.length === 0) throw new Xn("Choose at least one topic");
	if (t.length > 12) throw new Xn("Choose at most 12 topics");
	if (!Number.isInteger(e.count) || e.count < 1 || e.count > 60) throw new Xn("A worksheet can have 1 to 60 questions");
	let n = t.map((e) => Ze(e)), r = e.seed === void 0 ? Zn() : typeof e.seed == "string" ? C(e.seed) : e.seed >>> 0, i = e.difficulty ?? 2, a = tt({
		topics: t,
		count: e.count,
		seed: r,
		difficulty: i
	}), o = e.title?.trim() || (n.length === 1 ? n[0]?.title ?? "Math practice" : "Mixed math practice"), s = e.subtitle?.trim() || `${e.count} questions · ${Yn[String(i)]}`;
	return {
		id: $n(t, i, e.count, r),
		title: o,
		subtitle: s,
		topics: t,
		difficulty: i,
		seed: r,
		questions: a
	};
}
function $n(e, t, n, r) {
	return `${e.join(".")}_${Jn[String(t)]}${n}_${(r >>> 0).toString(36)}`;
}
// src/tools.ts
var er = (e) => e === 0 ? "K" : `Grade ${e}`, tr = class extends z {
	static widgetName = "worksheet-generator";
	render() {
		let t = /* @__PURE__ */ new Map();
		for (let e of Je) {
			let n = e.grades[0];
			t.set(n, [...t.get(n) ?? [], e]);
		}
		let n = this.attr("topic", "add-unlike-fractions");
		this.paint(R`<section class="card" aria-labelledby="wg-t"><h2 id="wg-t">Math worksheet generator</h2>
      <p class="sub">Printable worksheets with an answer key and worked solutions. Every sheet has an ID so you can print it again.</p>
      <form novalidate>
        <div><label for="wg-topic">Topic</label><select id="wg-topic" name="topic">
          ${[...t.entries()].sort((e, t) => e[0] - t[0]).map(([e, t]) => R`<optgroup label="From ${er(e)}">${t.map((e) => R`<option value="${e.id}" ${e.id === n ? "selected" : ""}>${e.title}</option>`)}</optgroup>`)}
        </select></div>
        <div class="row" style="margin-top:12px">
          <div><label for="wg-count">Questions</label><select id="wg-count" name="count">${[
			10,
			15,
			20,
			30
		].map((e) => R`<option ${e === 20 ? "selected" : ""}>${e}</option>`)}</select></div>
          <div><label for="wg-diff">Difficulty</label><select id="wg-diff" name="difficulty"><option value="1">Easy</option><option value="2" selected>Medium</option><option value="3">Hard</option><option value="mixed">Mixed</option></select></div>
          <div><label for="wg-paper">Paper</label><select id="wg-paper" name="paper"><option value="letter">US Letter</option><option value="a4">A4</option></select></div>
        </div>
        <label class="check-row"><input type="checkbox" name="solutions" checked> Include worked solutions</label>
        <div class="actions"><button type="submit">Print worksheet</button><button type="button" class="ghost pdf">Download PDF</button></div>
      </form>
      <div class="out" role="status" aria-live="polite"></div>${this.footer()}</section>`, ".check-row{display:flex;gap:8px;align-items:center;font-weight:500;margin-top:12px} .check-row input{width:auto;min-height:0}");
		let r = this.$("form"), i = () => {
			let e = new FormData(r), t = String(e.get("difficulty"));
			return {
				ws: Qn({
					topics: [String(e.get("topic"))],
					count: Number(e.get("count")),
					difficulty: t === "mixed" ? "mixed" : Number(t)
				}),
				paper: String(e.get("paper")),
				solutions: e.get("solutions") === "on"
			};
		}, a = (e) => {
			this.$(".out").innerHTML = R`<p class="sub" style="margin-top:12px">Worksheet ID: <strong>${e}</strong></p>`.value;
		};
		r.addEventListener("submit", (t) => {
			t.preventDefault();
			let { ws: n, paper: r, solutions: o } = i();
			ut(e(n, {
				paper: r,
				includeSolutions: o
			})), a(n.id);
		}), this.$(".pdf").addEventListener("click", async () => {
			let { ws: e, paper: t, solutions: n } = i(), r = this.$(".pdf");
			r.disabled = !0, r.textContent = "Preparing PDF…";
			try {
				let { renderWorksheetPdf: r } = await import("./chunks/render-pdf-C07i3qju.js"), i = await r(e, {
					paper: t,
					includeSolutions: n
				});
				lt(`worksheet-${e.id}.pdf`, i, "application/pdf"), a(e.id);
			} finally {
				r.disabled = !1, r.textContent = "Download PDF";
			}
		});
	}
}, nr = class extends z {
	static widgetName = "readiness-checker";
	static get observedAttributes() {
		return [
			...z.observedAttributes,
			"grade",
			"subject"
		];
	}
	session = null;
	render() {
		let e = this.attr("subject", "math") === "english" ? "english" : "math", t = this.intAttr("grade", 4, 0, 12);
		this.paint(R`<section class="card" aria-labelledby="rc-t"><h2 id="rc-t">${e === "math" ? "Math" : "English"} skills check</h2>
      <p class="sub">About 12 questions. Shows strengths and what to practise next. Not a test or a diagnosis.</p>
      <form novalidate><div class="row"><div><label for="rc-g">Grade</label><select id="rc-g" name="grade">${Array.from({ length: 13 }, (e, n) => R`<option value="${n}" ${n === t ? "selected" : ""}>${n === 0 ? "Kindergarten" : `Grade ${n}`}</option>`)}</select></div>
      <div><label for="rc-s">Subject</label><select id="rc-s" name="subject"><option value="math" ${e === "math" ? "selected" : ""}>Math</option><option value="english" ${e === "english" ? "selected" : ""}>English</option></select></div></div>
      <div class="actions"><button type="submit">Start the check</button></div></form>${this.footer()}</section>`), this.$("form").addEventListener("submit", (e) => {
			e.preventDefault();
			let t = new FormData(e.target);
			this.session = new zn(On(t.get("subject") === "english" ? "english" : "math", Number(t.get("grade")), "short"), Date.now()), this.step();
		});
	}
	step() {
		let e = this.session;
		if (!e) return;
		let t = e.current();
		if (!t) return this.result();
		let n = e.currentPassageId;
		this.paint(R`<section class="card" aria-labelledby="rc-t"><h2 id="rc-t">${e.blueprint.title}</h2>
      <div class="meta"><span>Question ${e.answered + 1} of ${e.total}</span></div>
      <div class="progress" aria-hidden="true"><span style="width:${e.answered / e.total * 100}%"></span></div>
      ${n ? R`<details class="result" open><summary>Reading passage: ${U(n).title}</summary>${Bt(U(n)).split(/\n\n+/).map((e) => R`<p>${e}</p>`)}</details>` : ""}
      <form novalidate><p class="prompt">${t.prompt}</p>
      ${t.kind === "choice" ? R`<div class="choices">${(t.choices ?? []).map((e) => R`<label class="opt"><input type="radio" name="a" value="${e}"> ${e}</label>`)}</div>` : R`<label for="rc-a" class="sr">Your answer</label><input id="rc-a" name="a" autocomplete="off">`}
      <div class="actions"><button type="submit">Next</button><button type="button" class="ghost skip">I don't know yet</button></div></form>${this.footer()}</section>`, ".opt{display:flex;gap:8px;align-items:center;border:1px solid var(--ts-line);border-radius:10px;padding:10px 12px;font-weight:500;margin:0;min-height:44px} .opt input{width:auto;min-height:0}"), this.$("form").addEventListener("submit", (t) => {
			t.preventDefault();
			let n = String(new FormData(t.target).get("a") ?? "");
			n.trim() && (e.answer(n), this.step());
		}), this.$(".skip").addEventListener("click", () => {
			e.skip(), this.step();
		});
	}
	result() {
		let e = this.session;
		if (!e) return;
		let t = e.result(), n = {
			secure: "Secure",
			developing: "Developing",
			"needs-practice": "Needs practice",
			"not-enough-evidence": "Not enough answers"
		};
		this.paint(R`<section class="card" aria-labelledby="rc-t"><h2 id="rc-t">${t.title}: results</h2>
      <p role="status"><strong>${t.totalCorrect} of ${t.totalAttempted}</strong> correct.</p>
      <table><thead><tr><th scope="col">Skill</th><th scope="col">Result</th></tr></thead><tbody>${t.skills.map((e) => R`<tr><td>${e.label}</td><td>${n[e.band]}</td></tr>`)}</tbody></table>
      <h2 style="margin-top:16px">Next steps</h2><ul>${t.nextSteps.map((e) => R`<li>${e}</li>`)}</ul>
      <p class="sub">${t.disclaimer}</p>
      <div class="actions"><button type="button" class="report">Download parent report</button><button type="button" class="ghost again">Start again</button></div>${this.footer()}</section>`), this.$(".report").addEventListener("click", () => lt("skills-check-report.html", qn(t), "text/html")), this.$(".again").addEventListener("click", () => this.render()), this.dispatchEvent(new CustomEvent("ts-complete", {
			detail: { result: t },
			bubbles: !0,
			composed: !0
		}));
	}
}, rr = class extends z {
	static widgetName = "study-planner";
	render() {
		let e = this.attr("system", "us") in K ? this.attr("system", "us") : "us", t = (() => {
			let e = /* @__PURE__ */ new Date();
			return e.setDate(e.getDate() + ((8 - e.getDay()) % 7 || 7)), e.toISOString().slice(0, 10);
		})();
		this.paint(R`<section class="card" aria-labelledby="sp-t"><h2 id="sp-t">Study and homeschool planner</h2>
      <p class="sub">A week-by-week plan in a sensible order, with review weeks. A starting point, not an accredited curriculum.</p>
      <form novalidate><div class="row">
        <div><label for="sp-sys">School system</label><select id="sp-sys" name="system">${Object.values(K).map((t) => R`<option value="${t.id}" ${t.id === e ? "selected" : ""}>${t.name}</option>`)}</select></div>
        <div><label for="sp-g">Grade or year</label><select id="sp-g" name="grade"></select></div>
        <div><label for="sp-sub">Subjects</label><select id="sp-sub" name="subjects"><option value="math,english">Math and English</option><option value="math">Math</option><option value="english">English</option></select></div>
      </div><div class="row" style="margin-top:12px">
        <div><label for="sp-w">Weeks</label><input id="sp-w" name="weeks" type="number" min="1" max="52" value="12"></div>
        <div><label for="sp-d">Days a week</label><input id="sp-d" name="days" type="number" min="1" max="7" value="4"></div>
        <div><label for="sp-m">Minutes a subject</label><input id="sp-m" name="minutes" type="number" min="10" max="120" step="5" value="30"></div>
        <div><label for="sp-s">Start date</label><input id="sp-s" name="start" type="date" value="${t}"></div>
      </div><div class="actions"><button type="submit">Make my plan</button></div></form>
      <div class="out"></div>${this.footer()}</section>`, ".week{margin-top:14px} .week h3{font-size:1rem;margin:0 0 6px}");
		let n = this.$("#sp-sys"), r = this.$("#sp-g"), i = () => {
			let e = K[n.value];
			r.innerHTML = e.grades.filter((e) => e.usGradeByAge >= 0).map((e) => R`<option value="${e.code}">${e.label}</option>`.value).join("");
		};
		i();
		let a = this.getAttribute("grade");
		a && (r.value = a), n.addEventListener("change", i), this.$("form").addEventListener("submit", (e) => {
			e.preventDefault();
			let t = new FormData(e.target), n = this.$(".out");
			try {
				let e = xn({
					system: String(t.get("system")),
					grade: String(t.get("grade")),
					subjects: String(t.get("subjects")).split(","),
					weeks: Number(t.get("weeks")),
					daysPerWeek: Number(t.get("days")),
					minutesPerSession: Number(t.get("minutes")),
					startDate: String(t.get("start")) || void 0
				});
				n.innerHTML = R`<div class="result"><strong>${e.title}</strong><p class="sub">${e.disclaimer}</p>
          <div class="actions"><button type="button" class="csv">Download spreadsheet (CSV)</button><button type="button" class="ghost ics">Add to calendar (.ics)</button></div>
          ${e.weeks.slice(0, 4).map((e) => R`<div class="week"><h3>Week ${e.week}${e.startDate ? ` (from ${e.startDate})` : ""}: ${e.focus}</h3><table><tbody>${e.sessions.map((e) => R`<tr><td>Day ${e.day}</td><td>${e.subject === "math" ? "Math" : "English"}</td><td>${e.topicTitle}</td><td>${e.activity}</td><td>${e.minutes} min</td></tr>`)}</tbody></table></div>`)}
          ${e.weeks.length > 4 ? R`<p class="sub">The download has all ${e.weeks.length} weeks.</p>` : ""}</div>`.value, this.$(".csv").addEventListener("click", () => lt("learning-plan.csv", Cn(e), "text/csv")), this.$(".ics").addEventListener("click", () => lt("learning-plan.ics", wn(e), "text/calendar"));
			} catch (e) {
				n.innerHTML = R`<p class="error" role="alert">${e instanceof Error ? e.message : "Please check the options."}</p>`.value;
			}
		});
	}
}, ir = class extends z {
	static widgetName = "support-checker";
	render() {
		let e = this.attr("subject", "math");
		this.paint(R`<section class="card" aria-labelledby="sc-t"><h2 id="sc-t">Does my child need extra ${e} support?</h2>
      <p class="sub">Six quick questions for parents. Answers stay on this page.</p>
      <form novalidate>${kn.map((e, t) => R`<fieldset class="q"><legend>${t + 1}. ${e.question}</legend>${e.options.map((t, n) => R`<label class="opt"><input type="radio" name="${e.id}" value="${n}"> ${t.label}</label>`)}</fieldset>`)}
      <div class="actions"><button type="submit">See guidance</button></div></form><div class="out" role="status" aria-live="polite"></div>${this.footer()}</section>`, ".q{border:0;padding:0;margin:0 0 14px} .q legend{font-weight:600;margin-bottom:6px} .opt{display:flex;gap:8px;align-items:center;font-weight:500;margin:4px 0;min-height:36px} .opt input{width:auto;min-height:0}"), this.$("form").addEventListener("submit", (t) => {
			t.preventDefault();
			let n = new FormData(t.target), r = {};
			for (let e of kn) n.get(e.id) !== null && (r[e.id] = Number(n.get(e.id)));
			let i = this.$(".out");
			if (!Object.keys(r).length) {
				i.innerHTML = R`<p class="error">Answer at least one question.</p>`.value;
				return;
			}
			let a = jn(r, e);
			i.innerHTML = R`<div class="result"><p class="big">${a.headline}</p><p>${a.summary}</p>
        <ul>${a.options.map((e) => R`<li><strong>${e.title}</strong> (${e.cost === "free" ? "free" : "cost varies"}): ${e.description}</li>`)}</ul>
        <p class="sub">${a.note}</p></div>`.value;
		});
	}
}, ar = class extends z {
	static widgetName = "tutoring-cost";
	render() {
		let e = this.attr("currency", "$").slice(0, 3);
		this.paint(R`<section class="card" aria-labelledby="tc-t"><h2 id="tc-t">Tutoring cost and budget calculator</h2>
      <p class="sub">Enter the prices you have been quoted. No prices are built in.</p>
      <form novalidate><div class="row">
        <div><label for="tc-p">Price per session (${e})</label><input id="tc-p" name="price" type="number" min="0" step="0.5" value="25"></div>
        <div><label for="tc-n">Sessions a week</label><input id="tc-n" name="per" type="number" min="1" max="14" value="2"></div>
        <div><label for="tc-m">Minutes a session</label><input id="tc-m" name="min" type="number" min="15" max="180" step="5" value="45"></div>
        <div><label for="tc-w">Weeks a year</label><input id="tc-w" name="weeks" type="number" min="1" max="52" value="40"></div>
        <div><label for="tc-b">Monthly budget (${e}, optional)</label><input id="tc-b" name="budget" type="number" min="0" step="5"></div>
      </div><div class="actions"><button type="submit">Calculate</button></div></form>
      <div class="out" role="status" aria-live="polite"></div>
      <details class="result"><summary>Compare support options</summary><table><thead><tr><th scope="col">Option</th><th scope="col">Good for</th><th scope="col">Watch out for</th></tr></thead><tbody>${Pn.map((e) => R`<tr><td>${e.format}</td><td>${e.goodFor.join("; ")}</td><td>${e.watchOutFor.join("; ")}</td></tr>`)}</tbody></table></details>
      ${this.footer()}</section>`), this.$("form").addEventListener("submit", (t) => {
			t.preventDefault();
			let n = new FormData(t.target), r = this.$(".out");
			try {
				let t = Number(n.get("price")), i = Mn({
					pricePerSession: t,
					sessionsPerWeek: Number(n.get("per")),
					minutesPerSession: Number(n.get("min")),
					weeksPerYear: Number(n.get("weeks"))
				}), a = String(n.get("budget") ?? "").trim(), o = a && t > 0 ? Nn({
					monthlyBudget: Number(a),
					pricePerSession: t
				}) : null, s = (t) => `${e}${t.toFixed(2)}`;
				r.innerHTML = R`<div class="result"><table><tbody>
          <tr><th scope="row">Per week</th><td>${s(i.perWeek)}</td></tr><tr><th scope="row">Per month (average)</th><td>${s(i.perMonth)}</td></tr>
          <tr><th scope="row">Per year</th><td>${s(i.perYear)}</td></tr><tr><th scope="row">Hourly rate</th><td>${s(i.perHour)}</td></tr></tbody></table>
          ${o ? R`<p><strong>Your budget covers about ${o.sessionsPerMonth} sessions a month (${o.sessionsPerWeek} a week).</strong> ${o.suggestion}</p>` : ""}
          <ul class="sub">${i.notes.map((e) => R`<li>${e}</li>`)}</ul></div>`.value;
			} catch (e) {
				r.innerHTML = R`<p class="error" role="alert">${e instanceof Error ? e.message : "Please check the numbers."}</p>`.value;
			}
		});
	}
};
function or() {
	B("ts-worksheet-generator", tr), B("ts-readiness-checker", nr), B("ts-study-planner", rr), B("ts-support-checker", ir), B("ts-tutoring-cost", ar);
}
// src/index.ts
var sr = [
	{
		tag: "ts-fraction-calculator",
		name: "Fraction calculator",
		description: "Add, subtract, multiply, divide and simplify fractions with steps."
	},
	{
		tag: "ts-percentage-calculator",
		name: "Percentage calculator",
		description: "Percent of a number, what percent, and percent change, with working."
	},
	{
		tag: "ts-multiplication-table",
		name: "Multiplication table",
		description: "Interactive, accessible times-table grid."
	},
	{
		tag: "ts-multiplication-practice",
		name: "Times tables practice",
		description: "Practice chosen tables with strategy hints; progress stays on the device."
	},
	{
		tag: "ts-math-practice",
		name: "Math practice",
		description: "Practice any of 70+ K-12 topics with worked solutions."
	},
	{
		tag: "ts-algebra-practice",
		name: "Algebra practice",
		description: "Equations, inequalities, expanding and factoring."
	},
	{
		tag: "ts-daily-challenge",
		name: "Daily math challenge",
		description: "One new question a day for a chosen grade."
	},
	{
		tag: "ts-reading-quiz",
		name: "Reading comprehension",
		description: "Original passages with comprehension questions and explanations."
	},
	{
		tag: "ts-grammar-quiz",
		name: "Grammar quiz",
		description: "Grammar, punctuation and parts of speech."
	},
	{
		tag: "ts-vocabulary-practice",
		name: "Vocabulary practice",
		description: "Synonyms and antonyms by grade band."
	},
	{
		tag: "ts-english-practice",
		name: "English practice",
		description: "Phonics, spelling, grammar or vocabulary, American or British spelling."
	},
	{
		tag: "ts-worksheet-generator",
		name: "Worksheet generator",
		description: "Printable math worksheets and PDFs with answer keys."
	},
	{
		tag: "ts-readiness-checker",
		name: "Grade readiness check",
		description: "Short skills check with a parent-friendly summary."
	},
	{
		tag: "ts-study-planner",
		name: "Study and homeschool planner",
		description: "Week-by-week plan with CSV and calendar export."
	},
	{
		tag: "ts-match-game",
		name: "Matching game",
		description: "Match fractions, times-table facts, synonyms or opposites."
	},
	{
		tag: "ts-support-checker",
		name: "Support checker for parents",
		description: "Balanced guidance on whether extra help is needed."
	},
	{
		tag: "ts-tutoring-cost",
		name: "Tutoring cost calculator",
		description: "Cost and budget planner using your own quoted prices."
	}
];
function cr() {
	gt(), Qt(), ln(), or(), Gt();
}
typeof window < "u" && typeof customElements < "u" && cr();
export { nn as AlgebraPractice, rn as DailyChallenge, an as EnglishPractice, mt as FractionCalculator, on as GrammarQuiz, Wt as MatchGame, tn as MathPractice, Zt as MultiplicationPractice, Kt as MultiplicationTable, ht as PercentageCalculator, en as QuizElement, nr as ReadinessChecker, cn as ReadingQuiz, rr as StudyPlanner, ir as SupportChecker, z as TsElement, ar as TutoringCost, sn as VocabularyPractice, sr as WIDGETS, tr as WorksheetGenerator, st as attributionUrl, cr as defineAll, rt as escapeHtml, Xt as explainFact };
