// Builds the Master 1000 static site (bilingual legal pages) — run: node build.mjs
// Sources of truth: legal/src/*.md (from the legal package). Placeholders are
// replaced here; the script FAILS if any [PLACEHOLDER] survives into output.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'legal', 'src');
const SITE = 'https://master1000-site.onrender.com';

// ── placeholder resolution (operator-confirmed 2026-07-13) ──
const COMMON = {
  '[COMPANY NAME]': 'Shaked Yizhak',
  '[CITY AND POSTAL CODE]': 'Vardon, 79535',
  '[עיר ומיקוד]': 'ורדון, 79535',
  '[PHONE NUMBER]': '+972-53-220-6866',
  '[COMPANY / BUSINESS REGISTRATION NUMBER]': 'Individual operator (Shaked Yizhak)',
  '[TERMS URL]': `${SITE}/terms`,
  '[PRIVACY POLICY URL]': `${SITE}/privacy`,
};
const EN = {
  ...COMMON,
  '[EU REPRESENTATIVE DETAILS]': 'Not appointed; contact the controller at the details above.',
  '[UK REPRESENTATIVE DETAILS]': 'Not appointed; contact the controller at the details above.',
  '[ANALYTICS PROVIDER]': 'None currently in use (no analytics provider)',
  '[CRASH REPORTING PROVIDER]': 'None currently in use (no crash-reporting provider)',
  'The current providers must be listed here before publication: **None currently in use (no analytics provider)** and **None currently in use (no crash-reporting provider)**.':
    'The App currently uses no third-party analytics or crash-reporting tools; this section will be updated before any such tool is introduced.',
};
const HE = {
  ...COMMON,
  '[COMPANY / BUSINESS REGISTRATION NUMBER]': 'עוסק יחיד (שקד יצחק)',
  '[EU REPRESENTATIVE DETAILS]': 'לא מונה; ניתן לפנות אלינו בפרטי הקשר שלעיל.',
  '[UK REPRESENTATIVE DETAILS]': 'לא מונה; ניתן לפנות אלינו בפרטי הקשר שלעיל.',
  '[ANALYTICS PROVIDER]': 'לא בשימוש כרגע (אין ספק אנליטיקה)',
  '[CRASH REPORTING PROVIDER]': 'לא בשימוש כרגע (אין ספק דיווח קריסות)',
};

function resolve(md, map) {
  let out = md;
  for (const [from, to] of Object.entries(map)) out = out.split(from).join(to);
  return out;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function stripFrontmatterAndWrapper(md) {
  let t = md.replace(/^---\n[\s\S]*?\n---\n/, '');
  t = t.replace(/^\s*<div dir="rtl">\s*$/m, '').replace(/^\s*<\/div>\s*$/m, '');
  return t;
}

/** markdown → HTML: headings, bold, links, ul/ol, tables, paragraphs */
function md2html(md) {
  const inline = (t) => esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/(^|\s)((?:https?:\/\/)[^\s<]+)/g, '$1<a href="$2">$2</a>')
    .replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, '<a href="mailto:$1">$1</a>');

  const lines = md.split('\n');
  const out = [];
  let list = null; // 'ul' | 'ol'
  let table = null; // array of rows
  const closeList = () => { if (list) { out.push(`</${list}>`); list = null; } };
  const closeTable = () => {
    if (!table) return;
    const [head, ...rows] = table;
    out.push('<div class="tablewrap"><table>');
    out.push('<thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>');
    for (const r of rows) out.push('<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>');
    out.push('</tbody></table></div>');
    table = null;
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (/^\|/.test(line.trim())) {
      closeList();
      const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue; // separator row
      (table ??= []).push(cells);
      continue;
    }
    closeTable();
    if (!line.trim()) { closeList(); continue; }
    const h = line.match(/^(#{1,3}) (.*)$/);
    if (h) { closeList(); out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); continue; }
    const li = line.match(/^(?:[-*]|(\d+)\.) (.*)$/);
    if (li) {
      const kind = li[1] ? 'ol' : 'ul';
      if (list !== kind) { closeList(); out.push(`<${kind}>`); list = kind; }
      out.push(`<li>${inline(li[2])}</li>`);
      continue;
    }
    closeList();
    out.push(`<p>${inline(line)}</p>`);
  }
  closeList();
  closeTable();
  return out.join('\n');
}

// The page shell below is the LIVE design, lifted verbatim from the committed
// HTML (commit b352fd1, "New marketing landing page + restyled legal pages").
// That restyle was never folded back into this script, so running the old
// generator silently downgraded the site: it stripped the sticky top nav from
// every legal page and replaced the marketing landing page with a stub. Keep
// these strings byte-identical to the published pages — the build is verified
// by rebuilding from committed sources and asserting a zero diff.
const CSS = {
  en: `
  *{margin:0;padding:0;box-sizing:border-box}
  body{background:#0B0C13;color:#F2F3F8;font-family:'Outfit','Heebo',-apple-system,'Segoe UI',Roboto,sans-serif;line-height:1.7}
  .topnav{position:sticky;top:0;z-index:20;backdrop-filter:blur(14px);background:rgba(11,12,19,.72);border-bottom:1px solid rgba(35,39,58,.7)}
  .topnav-in{max-width:760px;margin:0 auto;padding:15px 28px;display:flex;align-items:center;gap:11px}
  .brand{display:flex;align-items:center;gap:11px;text-decoration:none}
  .brand span{font-weight:800;font-size:16px;color:#F2F3F8}
  .navlinks{margin-left:auto;display:flex;gap:22px}
  .navlinks a{color:#9CA1BC;text-decoration:none;font-weight:600;font-size:14px}
  .navlinks a.on,.navlinks a:hover{color:#F2F3F8}
  .wrap{max-width:760px;margin:0 auto;padding:56px 28px 90px}
  a{color:#BFEF5A;text-decoration:none}a:hover{color:#8B7CF6}
  a:focus-visible{outline:2px solid #BFEF5A;outline-offset:2px;border-radius:4px}
  h1{font-weight:900;font-size:38px;letter-spacing:-.02em;margin:0 0 10px}
  h2{font-weight:800;font-size:19px;letter-spacing:-.01em;margin:34px 0 10px;color:#F2F3F8}
  h3{font-weight:800;font-size:15.5px;margin:22px 0 6px;color:#F2F3F8}
  p{margin:0 0 12px;color:#9CA1BC;font-size:14.5px;font-weight:500;line-height:1.7}
  ul,ol{margin:10px 0;padding-inline-start:22px;color:#9CA1BC;font-size:14.5px}
  li{margin:6px 0;line-height:1.7}
  strong{color:#F2F3F8;font-weight:700}
  .tablewrap{overflow-x:auto;margin:14px 0;border:1px solid #23273A;border-radius:12px}
  table{border-collapse:collapse;width:100%;font-size:13px}
  table:has(th:nth-child(3)){min-width:560px}
  th,td{text-align:start;padding:10px 12px;border-bottom:1px solid #23273A;color:#9CA1BC;vertical-align:top}
  th{color:#F2F3F8;background:#12141F;font-weight:700}
  tr:last-child td{border-bottom:none}
  .langswitch{display:inline-block;margin-bottom:8px;font-weight:700;font-size:13px}
  footer{margin-top:44px;padding-top:22px;border-top:1px solid #1A1D2B;color:#6E7391;font-size:12.5px;line-height:2}
  footer a{color:#9CA1BC;margin-inline-end:14px;display:inline-block}
  footer a:hover{color:#BFEF5A}
`,
  he: `
  *{margin:0;padding:0;box-sizing:border-box}
  body{background:#0B0C13;color:#F2F3F8;font-family:'Heebo','Outfit',-apple-system,'Segoe UI',Roboto,sans-serif;line-height:1.7}
  .topnav{position:sticky;top:0;z-index:20;backdrop-filter:blur(14px);background:rgba(11,12,19,.72);border-bottom:1px solid rgba(35,39,58,.7)}
  .topnav-in{max-width:760px;margin:0 auto;padding:15px 28px;display:flex;align-items:center;gap:11px}
  .brand{display:flex;align-items:center;gap:11px;text-decoration:none}
  .brand span{font-weight:800;font-size:16px;color:#F2F3F8}
  .navlinks{margin-inline-start:auto;display:flex;gap:22px}
  .navlinks a{color:#9CA1BC;text-decoration:none;font-weight:600;font-size:14px}
  .navlinks a.on,.navlinks a:hover{color:#F2F3F8}
  .wrap{max-width:760px;margin:0 auto;padding:56px 28px 90px}
  a{color:#BFEF5A;text-decoration:none}a:hover{color:#8B7CF6}
  a:focus-visible{outline:2px solid #BFEF5A;outline-offset:2px;border-radius:4px}
  h1{font-weight:800;font-size:36px;letter-spacing:-.02em;margin:0 0 10px}
  h2{font-weight:800;font-size:19px;letter-spacing:-.01em;margin:34px 0 10px;color:#F2F3F8}
  h3{font-weight:800;font-size:15.5px;margin:22px 0 6px;color:#F2F3F8}
  p{margin:0 0 12px;color:#9CA1BC;font-size:14.5px;font-weight:400;line-height:1.75}
  ul,ol{margin:10px 0;padding-inline-start:22px;color:#9CA1BC;font-size:14.5px}
  li{margin:6px 0;line-height:1.75}
  strong{color:#F2F3F8;font-weight:700}
  .tablewrap{overflow-x:auto;margin:14px 0;border:1px solid #23273A;border-radius:12px}
  table{border-collapse:collapse;width:100%;font-size:13px}
  table:has(th:nth-child(3)){min-width:560px}
  th,td{text-align:start;padding:10px 12px;border-bottom:1px solid #23273A;color:#9CA1BC;vertical-align:top}
  th{color:#F2F3F8;background:#12141F;font-weight:700}
  tr:last-child td{border-bottom:none}
  .langswitch{display:inline-block;margin-bottom:8px;font-weight:700;font-size:13px}
  footer{margin-top:44px;padding-top:22px;border-top:1px solid #1A1D2B;color:#6E7391;font-size:12.5px;line-height:2}
  footer a{color:#9CA1BC;margin-inline-end:14px;display:inline-block}
  footer a:hover{color:#BFEF5A}
`,
};

const BRAND_SVG = `<svg width="30" height="30" viewBox="0 0 68 68"><defs><linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D8FA82"></stop><stop offset=".6" stop-color="#BFEF5A"></stop><stop offset="1" stop-color="#9ED93B"></stop></linearGradient></defs><path d="M34 4 c17 0 28 10.5 28 26 c0 15.5 -11 26 -28 26 h-8 l-11.5 9.8 q-2.8 2.4 -2.8 -1.2 v-13.4 c-6 -4.8 -9.7 -12 -9.7 -21.2 c0 -15.5 11 -26 32 -26 z" fill="url(#pl)"></path><text x="33" y="40" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="900" font-size="26" letter-spacing="-1.2" fill="#12141F">1K</text><circle cx="57" cy="9" r="6.5" fill="#8B7CF6"></circle><circle cx="57" cy="9" r="2.2" fill="#F2F3F8"></circle></svg>`;

const on = (active, id) => (active === id ? ' class="on"' : '');
const NAV = {
  en: (a) => `<a href="/privacy"${on(a, 'privacy')}>Privacy</a><a href="/terms"${on(a, 'terms')}>Terms</a><a href="/support.html"${on(a, 'support')}>Support</a>`,
  he: (a) => `<a href="/he/privacy"${on(a, 'privacy')}>פרטיות</a><a href="/he/terms"${on(a, 'terms')}>תנאים</a>`,
};

const FOOTER_LINKS = `
  <a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Use</a><a href="/he/privacy">מדיניות פרטיות</a><a href="/he/terms">תנאי שימוש</a><a href="/support.html">Support</a><a href="/cancel.html">Cancel a subscription · ביטול עסקה</a>
  <br>© ${new Date().getFullYear()} Shaked Yizhak (Master 1000) · <a href="mailto:Shaked54321@gmail.com">Shaked54321@gmail.com</a>`;

function page({ title, desc, lang, dir, canonical, active, langSwitch, body }) {
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<link rel="stylesheet" href="/fonts/fonts.css">
<style>${CSS[lang] ?? CSS.en}</style>
</head>
<body>
<div class="topnav"><div class="topnav-in">
  <a class="brand" href="/">
    ${BRAND_SVG}
    <span>Master <span style="color:#BFEF5A">1000</span></span>
  </a>
  <div class="navlinks">${(NAV[lang] ?? NAV.en)(active)}</div>
</div></div>
<div class="wrap">
${langSwitch ? `<a class="langswitch" href="${langSwitch.href}" lang="${langSwitch.lang}" dir="${langSwitch.dir}">${langSwitch.label}</a>` : ""}
${body}
<footer>${FOOTER_LINKS}</footer>
</div>
</body>
</html>`;
}

const read = (f) => fs.readFileSync(path.join(src, f), 'utf8');
const write = (rel, html) => {
  const p = path.join(here, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
};

const docs = [
  {
    file: 'privacy-policy-en.md', map: EN, out: 'privacy/index.html', lang: 'en', dir: 'ltr', active: 'privacy',
    title: 'Privacy Policy — Master 1000', desc: 'How Master 1000 collects, uses, and protects your personal information.',
    canonical: `${SITE}/privacy`, langSwitch: { href: '/he/privacy', label: 'עברית ←', lang: 'he', dir: 'rtl' },
  },
  {
    file: 'terms-of-use-en.md', map: EN, out: 'terms/index.html', lang: 'en', dir: 'ltr', active: 'terms',
    title: 'Terms of Use — Master 1000', desc: 'The terms that govern your use of Master 1000, including subscriptions.',
    canonical: `${SITE}/terms`, langSwitch: { href: '/he/terms', label: 'עברית ←', lang: 'he', dir: 'rtl' },
  },
  {
    file: 'privacy-policy-he.md', map: HE, out: 'he/privacy/index.html', lang: 'he', dir: 'rtl', active: 'privacy',
    title: 'מדיניות פרטיות — Master 1000', desc: 'כיצד Master 1000 אוספת, משתמשת ומגינה על המידע האישי שלך.',
    canonical: `${SITE}/he/privacy`, langSwitch: { href: '/privacy', label: '→ English', lang: 'en', dir: 'ltr' },
  },
  {
    file: 'terms-of-use-he.md', map: HE, out: 'he/terms/index.html', lang: 'he', dir: 'rtl', active: 'terms',
    title: 'תנאי שימוש — Master 1000', desc: 'התנאים החלים על השימוש ב-Master 1000, כולל מנויים.',
    canonical: `${SITE}/he/terms`, langSwitch: { href: '/terms', label: '→ English', lang: 'en', dir: 'ltr' },
  },
];

const written = [];
for (const d of docs) {
  const md = resolve(stripFrontmatterAndWrapper(read(d.file)), d.map);
  const html = page({ ...d, body: md2html(md) });
  // both shapes serve the full page: Render's clean URL `/privacy` maps to
  // privacy.html, while `/privacy/` maps to privacy/index.html — a redirect
  // stub at privacy.html would meta-refresh onto itself in a loop.
  write(d.out, html);
  const flat = d.out.replace('/index.html', '.html');
  write(flat, html);
  written.push(d.out, flat);
}

// ── home + support ──
const home = `
<div class="hero">
  <h1>Master the 1,000 sentences<br>natives actually use.</h1>
  <p>Master 1000 is a language-learning app for iPhone: real sentences, Smart Recall reviews, and AI-scored speaking practice in 23 languages. The first 100 sentences are free forever.</p>
</div>
<div class="cards">
  <a class="card" href="/privacy"><h3>Privacy Policy</h3><p>What we collect, why, and your rights.</p></a>
  <a class="card" href="/terms"><h3>Terms of Use</h3><p>The rules of the service and your subscription.</p></a>
  <a class="card" href="/support.html"><h3>Support</h3><p>We answer fast.</p></a>
</div>`;
// index.html is NOT generated. The published landing page is a hand-built
// marketing page (animated hero, OG tags, responsive breakpoints) that this
// script never produced — running the old generator replaced it with the stub
// above and silently destroyed it. The stub is kept only as the reference for
// what a generated homepage would contain; edit index.html directly instead.
void home;

const support = `
<h1>Support</h1>
<p>We usually reply within one business day.</p>
<h2>Contact us</h2>
<p>Email: Shaked54321@gmail.com — include your device model, iOS version, and a short description (screenshots help).</p>
<h2>How do I manage or cancel my subscription?</h2>
<p>Subscriptions are handled by Apple. Open <strong>Settings → your name → Subscriptions</strong> on your iPhone, or use "Restore Purchases" inside the app's Premium screen. Deleting the app or your account does not cancel an Apple subscription. You can also send us a cancellation notice by email — see <a href="/cancel.html">Cancel a subscription</a>.</p>
<h2>Speak mode can't hear me</h2>
<p>Make sure the app has microphone permission (<strong>Settings → Master 1000 → Microphone</strong>), hold the mic button while you speak, and release when you finish. In Auto mode, wait for the chime before speaking.</p>
<h2>How do I delete my account and data?</h2>
<p>Profile → Settings → Delete account, or email Shaked54321@gmail.com. Deletion happens right away; our <a href="/privacy">Privacy Policy</a> explains what is deleted and what is kept.</p>
<h2>My progress didn't sync</h2>
<p>Progress is saved to our servers for guests and accounts alike. A guest account can't be recovered after you delete the app, so create a free account from Profile to keep your progress on any phone.</p>`;
write('support.html', page({
  title: 'Support — Master 1000', desc: 'Get help with Master 1000: subscriptions, microphone, account deletion, sync.',
  lang: 'en', dir: 'ltr', canonical: `${SITE}/support.html`, active: 'support', body: md2htmlNoop(support),
}));
written.push('support.html');
function md2htmlNoop(html) { return html; } // support body is already HTML

// Dedicated cancellation page (Israeli Consumer Protection Law s.14ט), linked from
// the homepage and every page footer. Details: Terms §12.1.
const PHONE = COMMON['[PHONE NUMBER]'];
const TEL = `<a href="tel:${PHONE.replace(/-/g, '')}" style="white-space:nowrap" dir="ltr">${PHONE}</a>`;
const NOTICE = 'mailto:Shaked54321@gmail.com?subject=%D7%94%D7%95%D7%93%D7%A2%D7%AA%20%D7%91%D7%99%D7%98%D7%95%D7%9C%20%2F%20Cancellation%20notice&body=%D7%A9%D7%9D%20%2F%20Name%3A%0A%D7%9E%D7%A1%D7%A4%D7%A8%20%D7%AA%D7%B4%D7%96%20%2F%20Israeli%20ID%20number%3A%0A%D7%9B%D7%AA%D7%95%D7%91%D7%AA%20%D7%94%D7%93%D7%95%D7%90%D7%B4%D7%9C%20%D7%A9%D7%9C%20%D7%94-Apple%20ID%20%2F%20Apple%20ID%20email%3A%0A'; // prefilled cancellation notice
const SUBS = '<a href="https://apps.apple.com/account/subscriptions">';
const cancel = `
<div lang="he" dir="rtl">
<h1>ביטול עסקה</h1>
<p>אפשר לבטל מנוי Master 1000 בכל עת.</p>
<h2>הדרך המהירה: באייפון</h2>
<p><strong>הגדרות ← השם שלכם ← מינויים ← Master 1000 ← ביטול מינוי</strong> (או ${SUBS}פתחו את המינויים ישירות</a>). החידוש נעצר, וגישת Premium נשארת עד סוף התקופה ששולמה.</p>
<h2>הודעת ביטול אלינו</h2>
<p>אפשר גם לשלוח לנו הודעת ביטול <a href="${NOTICE}">בדוא״ל ל‑Shaked54321@gmail.com</a>, בטלפון ${TEL} או בדואר רשום (ורדון 75ב׳, ורדון 79535). נא לציין שם, מספר תעודת זהות, וכתובת הדוא״ל של ה‑Apple ID או של חשבון Master 1000. ההודעה נכנסת לתוקף בתוך 3 ימי עסקים (6 בדואר רשום); כל חיוב שייגבה אחרי מועד זה, וכן החלק היחסי של תשלום מראש בעד יתרת התקופה, יוחזרו לכם על ידינו.</p>
<p>שימו לב: הודעה אלינו אינה מכבה את החידוש ב‑App Store, כי רק אתם או Apple יכולים לעשות זאת. אם Apple תחייב אחרי מועד הביטול, נחזיר לכם את הסכום.</p>
<p>אפשר גם לבטל בתוך 14 ימים מיום הרכישה (או מיום קבלת פרטים אלה, לפי המאוחר), גם אם כבר התחלתם להשתמש ב‑Premium, ולקבל את הסכום ששילמתם בניכוי החלק בעד הזמן שכבר השתמשתם. הפרטים המלאים: סעיף 12.1 ב<a href="/he/terms">תנאי השימוש</a>.</p>
</div>
<hr style="border:0;border-top:1px solid #1A1D2B;margin:32px 0">
<div lang="en" dir="ltr">
<h1>Cancel a subscription</h1>
<p>You can cancel a Master 1000 subscription at any time.</p>
<h2>Quickest: on your iPhone</h2>
<p><strong>Settings → your name → Subscriptions → Master 1000 → Cancel Subscription</strong> (or ${SUBS}open your subscriptions directly</a>). Renewal stops, and Premium stays available until the end of the period already paid for.</p>
<h2>A cancellation notice to us</h2>
<p>You can also send us a cancellation notice <a href="${NOTICE}">by email to Shaked54321@gmail.com</a>, by phone at ${TEL} or by registered mail (Vardon 75B, Vardon, 79535, Israel). Please include your name, your Israeli ID number (if you have one) and the email address of your Apple ID or Master 1000 account. A notice takes effect within 3 business days (6 by registered mail). We refund any charge made after that date, and the unused part of any payment made in advance, ourselves.</p>
<p>Please note: a notice to us does not turn off renewal in the App Store, because only you or Apple can do that. If Apple charges you after the cancellation date, we refund it.</p>
<p>You may also cancel within 14 days of the purchase (or of receiving these details, if later), even if you have started using Premium, and get back what you paid less the part for the time you already used. Full details: section 12.1 of the <a href="/terms">Terms of Use</a>.</p>
</div>`;
write('cancel.html', page({
  title: 'Cancel a subscription — Master 1000', desc: 'How to cancel a Master 1000 subscription. ביטול עסקה.',
  lang: 'he', dir: 'rtl', canonical: `${SITE}/cancel.html`, active: 'cancel', body: md2htmlNoop(cancel),
}));
written.push('cancel.html');

// ── validation: no unresolved placeholders in any public output ──
const offenders = [];
for (const rel of ['privacy/index.html', 'terms/index.html', 'he/privacy/index.html', 'he/terms/index.html', 'index.html', 'support.html']) {
  const html = fs.readFileSync(path.join(here, rel), 'utf8');
  const m = html.match(/\[(?:[A-Z][A-Z /-]{3,}|עיר ומיקוד)\]/g);
  if (m) offenders.push(`${rel}: ${[...new Set(m)].join(', ')}`);
}
if (offenders.length) {
  console.error('UNRESOLVED PLACEHOLDERS:\n' + offenders.join('\n'));
  process.exit(1);
}
console.log('built:', written.join(', '));
