#!/usr/bin/env python3
"""
StampLingo Content Maintenance CLI
Usage:
  python3 scripts/content_tool.py stats
  python3 scripts/content_tool.py missing-glossary <course_id>
  python3 scripts/content_tool.py bump-sw
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAC_JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"


def run_js(script):
    node = shutil.which("node")
    if node:
        shim = (
            "const fs = require('fs'), vm = require('vm');\n"
            "function load(p){ vm.runInThisContext(fs.readFileSync(p,'utf8'),{filename:p}); }\n"
            "function print(...a){ console.log(...a); }\n"
        )
        return subprocess.check_output([node, "-e", shim + script], text=True)
    return subprocess.check_output([MAC_JSC, "-e", script], text=True)


def cmd_stats():
    js = f"""
globalThis.window = globalThis;
load('{ROOT}/courses/registry.js');
for (const cfg of CourseRegistry.getAll()) {{
  for (const mod of cfg.modules) load('{ROOT}/courses/' + cfg.id + '/' + mod);
  const p = window.CoursePacks[cfg.id];
  const rps = (window.CourseRoleplays && window.CourseRoleplays[cfg.id]) || [];
  const phs = (window.CoursePhonics && window.CoursePhonics[cfg.id]) || [];
  print(cfg.flag + ' ' + cfg.id.toUpperCase() + ': words=' + p.words.length +
        ' readings=' + p.readingPassages.length +
        ' grammar=' + p.grammarUnits.length +
        ' roleplays=' + rps.length +
        ' phonics=' + phs.length +
        ' glossary=' + Object.keys(p.glossary).length);
}}
"""
    print(run_js(js).strip())


def cmd_missing_glossary(cid):
    js = f"""
const store = {{}};
globalThis.window = globalThis;
globalThis.localStorage = {{ getItem: k => k in store ? store[k] : null, setItem: (k, v) => {{ store[k] = String(v); }} }};
load('{ROOT}/courses/registry.js');
for (const mod of CourseRegistry.get('{cid}').modules) load('{ROOT}/courses/{cid}/' + mod);
load('{ROOT}/js/storage.js');
load('{ROOT}/js/i18n.js');
load('{ROOT}/js/glossary.js');
Storage.setActiveCourse('{cid}');
const cfg = CourseRegistry.get('{cid}');
const pack = Storage.getActivePack();
const tokenRe = new RegExp(cfg.tokenRegexStr, 'g');
const miss = {{}};
const scan = (s) => {{
  if (!s) return;
  if (cfg.scriptMode === 'cjk') {{
    for (const seg of ExampleGlossary.tokenizeSentence(s)) {{
      if (seg.isToken && !seg.entry && !ExampleGlossary.lookup(seg.text)) {{
        miss[seg.text] = {{ raw: seg.text, example: s }};
      }}
    }}
  }} else {{
    for (const tk of (s.match(tokenRe) || [])) {{
      const low = tk.toLowerCase();
      if (!ExampleGlossary.lookup(tk) && !miss[low]) miss[low] = {{ raw: tk, example: s }};
    }}
  }}
}};
for (const w of pack.words) scan(w.exampleTarget);
for (const p of pack.readingPassages) for (const s of p.sentences) scan(s.text);
print(JSON.stringify(miss, null, 2));
"""
    out = run_js(js)
    data = json.loads(out)
    print(f"[{cid}] Missing glossary tokens: {len(data)}")
    if data:
        print(json.dumps(data, ensure_ascii=False, indent=2)[:2000])


def cmd_bump_sw():
    sw_path = os.path.join(ROOT, "sw.js")
    txt = open(sw_path, encoding="utf-8").read()
    m = re.search(r"stamplingo-v(\d+)", txt)
    assert m, "Version pattern stamplingo-vN not found in sw.js"
    old_v = int(m.group(1))
    new_v = old_v + 1
    open(sw_path, "w", encoding="utf-8").write(
        txt.replace(f"stamplingo-v{old_v}", f"stamplingo-v{new_v}", 1)
    )
    print(f"Bumped sw.js CACHE_NAME: stamplingo-v{old_v} -> stamplingo-v{new_v}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(0)
    cmd = sys.argv[1]
    if cmd == "stats":
        cmd_stats()
    elif cmd == "missing-glossary" and len(sys.argv) >= 3:
        cmd_missing_glossary(sys.argv[2])
    elif cmd == "bump-sw":
        cmd_bump_sw()
    else:
        print(__doc__)
        sys.exit(1)
