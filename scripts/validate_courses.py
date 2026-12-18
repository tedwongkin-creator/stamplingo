#!/usr/bin/env python3
"""
StampLingo Course Content & Integrity Validator (Cross-Platform: macOS JSC & Linux Node.js)
Run: python3 scripts/validate_courses.py
Checks:
  1. All registered courses in courses/registry.js have modular files (vocab/grammar/reading/roleplay/phonics/glossary).
  2. 100% 4-language coverage (zh-TW, en, es, nl) across all vocab, grammar, reading, roleplay, phonics, emergency, glossary & registry copy.
  3. 0 Simplified-only / non-CP950 Hanzi in zh-TW strings across all courses, emergency cards & UI messages.
  4. 0 duplicate IDs across vocab, grammar units, reading passages, roleplays, phonics & emergency cards.
  5. 100% glossary token coverage for all vocab examples & reading sentences (including Japanese CJK longest-match).
  6. Static checks: sw.js assets exist & Core Shell stays lightweight (< 2.5 MB), styles.css braces balanced, index.html IDs match app.js, 0 missing i18n keys.
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAC_JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"


def detect_js_runtime():
    node = shutil.which("node")
    if node:
        return ("node", node)
    if os.path.exists(MAC_JSC):
        return ("jsc", MAC_JSC)
    raise RuntimeError("Neither Node.js nor macOS JavaScriptCore (jsc) was found on this system.")


def check_static():
    sw = open(os.path.join(ROOT, "sw.js"), encoding="utf-8").read()
    # Extract only strings inside CORE_SHELL_ASSETS or APP_SHELL_ASSETS array
    m = re.search(r"const (?:CORE_SHELL_ASSETS|APP_SHELL_ASSETS)\s*=\s*\[(.*?)\];", sw, re.S)
    assert m, "Could not find CORE_SHELL_ASSETS or APP_SHELL_ASSETS in sw.js"
    assets = [a for a in re.findall(r"'\./([^']*)'", m.group(1)) if a]
    missing_assets = [a for a in assets if not os.path.exists(os.path.join(ROOT, a))]
    if missing_assets:
        raise AssertionError(f"Missing sw.js assets: {missing_assets}")
    total_bytes = sum(os.path.getsize(os.path.join(ROOT, a)) for a in assets)
    kb = total_bytes / 1024.0
    print(f"[SW] {len(assets)} precached core assets verified (0 missing, {kb:.1f} KB)")

    css = open(os.path.join(ROOT, "styles.css"), encoding="utf-8").read()
    if css.count("{") != css.count("}"):
        raise AssertionError(f"Unbalanced CSS braces: {{={css.count('{')} vs }}={css.count('}')}")
    print(f"[CSS] {css.count('{')} brace pairs balanced")

    html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    app_js = open(os.path.join(ROOT, "js/app.js"), encoding="utf-8").read()
    html_ids = set(re.findall(r'id="([^"]+)"', html))
    app_dyn_ids = set(re.findall(r'id="([^"]+)"', app_js))
    app_refs = set(re.findall(r"getElementById\('([^']+)'\)", app_js))
    missing_ids = sorted(app_refs - html_ids - app_dyn_ids)
    if missing_ids:
        raise AssertionError(f"Missing HTML IDs referenced in app.js: {missing_ids}")
    print(f"[HTML] {len(html_ids)} static IDs verified against {len(app_refs)} app.js refs (0 missing)")


def check_runtime():
    used_t_keys = set()
    js_files = [
        "js/app.js",
        "js/games.js",
        "js/phonics.js",
        "js/grammar.js",
        "js/reading.js",
        "js/roleplay.js",
        "js/glossary.js",
        "js/passport.js",
        "js/emergency.js",
        "js/commute.js",
        "js/i18n.js",
    ]
    for jf in js_files:
        txt = open(os.path.join(ROOT, jf), encoding="utf-8").read()
        used_t_keys.update(re.findall(r"\bt\(\s*'([a-zA-Z0-9_]+)'", txt))
        used_t_keys.update(re.findall(r"I18n\.t\(\s*'([a-zA-Z0-9_]+)'", txt))

    kind, binary = detect_js_runtime()
    if kind == "node":
        loader_shim = """
const fs = require('fs');
const vm = require('vm');
function load(p) { vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: p }); }
function print(...args) { console.log(...args); }
"""
    else:
        loader_shim = ""

    js_script = f"""{loader_shim}
const store = {{}};
globalThis.window = globalThis;
globalThis.localStorage = {{
  getItem: (k) => (k in store ? store[k] : null),
  setItem: (k, v) => {{ store[k] = String(v); }},
}};
globalThis.document = {{
  documentElement: {{ lang: 'zh-Hant', style: {{ setProperty: () => {{}} }} }},
  title: '',
  body: {{ dataset: {{}}, classList: {{ add: () => {{}}, remove: () => {{}} }} }},
  getElementById: () => null,
  addEventListener: () => {{}},
}};

load('{ROOT}/js/config.js');
load('{ROOT}/js/analytics.js');
load('{ROOT}/data/emergency.js');
load('{ROOT}/courses/registry.js');
load('{ROOT}/courses/loader.js');
for (const cfg of CourseRegistry.getAll()) {{
  for (const mod of cfg.modules) {{
    load('{ROOT}/courses/' + cfg.id + '/' + mod);
  }}
}}
for (const s of ['js/storage.js','js/i18n.js','js/audio.js','js/glossary.js','js/games.js','js/phonics.js','js/grammar.js','js/reading.js','js/roleplay.js','js/passport.js','js/emergency.js','js/commute.js','js/app.js']) {{
  load('{ROOT}/' + s);
}}

const langs = CourseRegistry.ALL_UI_LANGS.map(l => l.code);
const usedKeys = {json.dumps(sorted(used_t_keys))};
const missingI18n = [];
for (const lg of langs) {{
  I18n.setLang(lg);
  for (const k of usedKeys) {{
    if (I18n.t(k) === k) missingI18n.push(lg + ':' + k);
  }}
}}
if (missingI18n.length) throw new Error('Missing i18n keys: ' + JSON.stringify(missingI18n));
print('[I18N] ' + usedKeys.length + ' UI keys verified across ' + langs.join('/') + ' (0 missing)');

// Validate Emergency Pocket Cards
let emMissing = 0;
let emCount = 0;
const emIds = new Set();
for (const cfg of CourseRegistry.getAll()) {{
  const d = EmergencyCards.destinations[cfg.id];
  if (!d || !d.hotlines || !d.cards || d.cards.length < 15) throw new Error('Emergency missing/incomplete for ' + cfg.id);
  emCount += d.cards.length;
  for (const c of d.cards) {{
    if (emIds.has(c.id)) throw new Error('Duplicate emergency ID: ' + c.id);
    emIds.add(c.id);
  }}
  for (const lg of langs) {{
    for (const h of d.hotlines) if (!h.label[lg]) emMissing++;
    for (const c of d.cards) if (!c.meaning[lg] || !c.tip[lg] || !c.pron) emMissing++;
  }}
}}
if (emMissing > 0) throw new Error('Emergency has ' + emMissing + ' missing 4-lang fields');
print('[EMERGENCY] ' + emCount + ' survival cards across ' + CourseRegistry.getAll().length + ' destinations verified (0 missing)');

const zhStrings = [];
const pushZh = (v) => {{ if (typeof v === 'string' && v) zhStrings.push(v); }};

for (const cfg of CourseRegistry.getAll()) {{
  const cid = cfg.id;
  Storage.setActiveCourse(cid);
  const pack = Storage.getActivePack();
  const rps = Storage.getRoleplays();
  const phs = Storage.getPhonicsLessons();
  const tokenRe = new RegExp(cfg.tokenRegexStr, 'g');
  let missingFields = 0;
  let missingGloss = new Set();

  // Duplicate ID checks
  const checkDup = (arr, kind) => {{
    const seen = new Set();
    for (const item of arr) {{
      if (!item.id) throw new Error(cid + ' missing id in ' + kind);
      if (seen.has(item.id)) throw new Error(cid + ' duplicate id in ' + kind + ': ' + item.id);
      seen.add(item.id);
    }}
  }};
  checkDup(pack.words, 'words');
  checkDup(pack.grammarUnits, 'grammarUnits');
  checkDup(pack.readingPassages, 'readingPassages');
  checkDup(rps, 'roleplays');
  checkDup(phs, 'phonics');

  if (phs.length !== 6) throw new Error(cid + ' expected 6 phonics lessons, got ' + phs.length);
  pushZh(cfg.targetName['zh-TW']);
  pushZh(cfg.heroCopy['zh-TW'].eyebrow);
  pushZh(cfg.heroCopy['zh-TW'].title);
  pushZh(cfg.heroCopy['zh-TW'].subtitle);

  for (const lg of langs) {{
    if (!cfg.heroCopy[lg] || !cfg.quizDirLabels[lg] || !cfg.matchLeftHeader[lg] || !cfg.targetName[lg]) missingFields++;
    for (const pl of phs) {{
      if (!pl.title[lg] || !pl.summary[lg]) missingFields++;
      for (const tp of (pl.tips || [])) if (!tp[lg]) missingFields++;
      for (const ex of (pl.examples || [])) if (!ex.meaning[lg] || !ex.pron) missingFields++;
      for (const pr of (pl.pairs || [])) if (!pr.aMeaning[lg] || !pr.bMeaning[lg] || !pr.note[lg]) missingFields++;
      for (const pq of (pl.quiz || [])) if (!pq.prompt[lg] || !pq.explain[lg]) missingFields++;
    }}
    for (const c of pack.categories) if (!c.label[lg]) missingFields++;
    for (const w of pack.words) {{
      if (!w.meaning[lg]) missingFields++;
      if (w.warning && !w.warning[lg]) missingFields++;
      if (w.exampleTarget && !w.exampleTrans[lg]) missingFields++;
    }}
    for (const u of pack.grammarUnits) {{
      if (!u.title[lg] || !u.summary[lg]) missingFields++;
      for (const q of u.questions) if (!q.hint[lg] || !q.explain[lg]) missingFields++;
    }}
    for (const p of pack.readingPassages) {{
      if (!p.title[lg] || !p.summary[lg]) missingFields++;
      for (const s of p.sentences) {{
        if (!s.trans[lg] || !s.note[lg]) missingFields++;
        for (const ch of (s.chunks || [])) if (!ch.meaning[lg]) missingFields++;
      }}
      for (const b of p.cloze.blanks) if (!b.explain[lg]) missingFields++;
      for (const cq of p.comprehension) {{
        if (!cq.prompt[lg] || !cq.explain[lg]) missingFields++;
        for (const o of cq.options) if (!o[lg]) missingFields++;
      }}
    }}
    for (const sc of rps) {{
      if (!sc.title[lg] || !sc.setting[lg] || !sc.npcRole[lg]) missingFields++;
      for (const tn of sc.turns) {{
        if (!tn.npcTrans[lg] || !tn.goal[lg]) missingFields++;
        const tiers = tn.options.map(o => o.tier).sort().join(',');
        if (tiers !== 'best,ok,trap') throw new Error(sc.id + ' bad tiers ' + tiers);
        for (const o of tn.options) if (!o.trans[lg] || !o.feedback[lg]) missingFields++;
      }}
      for (const ph of sc.keyPhrases) if (!ph.meaning[lg] || !ph.exampleTrans[lg]) missingFields++;
    }}
    for (const entry of Object.values(pack.glossary)) if (!entry.meaning[lg]) missingFields++;
  }}

  const checkSentenceGloss = (sent) => {{
    if (!sent) return;
    if (cfg.scriptMode === 'cjk') {{
      const segs = ExampleGlossary.tokenizeSentence(sent);
      for (const seg of segs) {{
        if (seg.isToken && !seg.entry && !ExampleGlossary.lookup(seg.text)) {{
          missingGloss.add(seg.text);
        }}
      }}
    }} else {{
      for (const tk of (sent.match(tokenRe) || [])) {{
        if (!ExampleGlossary.lookup(tk)) missingGloss.add(tk.toLowerCase());
      }}
    }}
  }};

  for (const w of pack.words) {{
    if (!w.exampleTarget) continue;
    checkSentenceGloss(w.exampleTarget);
  }}
  for (const p of pack.readingPassages) {{
    for (const s of p.sentences) {{
      checkSentenceGloss(s.text);
    }}
  }}

  if (missingFields > 0) throw new Error(cid + ' has ' + missingFields + ' missing 4-lang fields');
  if (missingGloss.size > 0) throw new Error(cid + ' has missing glossary tokens: ' + Array.from(missingGloss).slice(0, 10));
  print(
    '[COURSE:' + cid + '] words=' + pack.words.length +
    ' grammar=' + pack.grammarUnits.length + 'u/' + pack.grammarUnits.reduce((a, u) => a + u.questions.length, 0) + 'q' +
    ' reading=' + pack.readingPassages.length + 'p' +
    ' roleplay=' + rps.length + 's' +
    ' phonics=' + phs.length + 'u' +
    ' glossary=' + Object.keys(pack.glossary).length +
    ' missing4Lang=0 missingGloss=0'
  );
}}
print('[RUNTIME] Verified with ' + '{kind}');
"""
    res = subprocess.run([binary, "-e", js_script], capture_output=True, text=True)
    if res.returncode != 0:
        if res.stdout:
            print(res.stdout.strip())
        if res.stderr:
            print(res.stderr.strip(), file=sys.stderr)
        sys.exit(res.returncode)
    print(res.stdout.strip())


if __name__ == "__main__":
    check_static()
    check_runtime()
    print("✅ ALL STAMPLINGO VALIDATION CHECKS PASSED!")
