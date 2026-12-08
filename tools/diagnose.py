#!/usr/bin/env python3
# tools/diagnose.py — find the 375px overflow culprit + layout sanity metrics.
import asyncio, json
from playwright.async_api import async_playwright

URL = "http://localhost:4333/"

JS = """
() => {
  const doc = document.documentElement;
  const out = { scrollW: doc.scrollWidth, clientW: doc.clientWidth, culprits: [] };
  const walk = (el) => {
    const r = el.getBoundingClientRect();
    if (r.right > doc.clientWidth + 1 || r.left < -1) {
      out.culprits.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className.baseVal !== undefined ? el.className.baseVal : el.className || '').toString().slice(0, 60),
        left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
        text: (el.textContent || '').trim().slice(0, 40),
      });
    }
    for (const c of el.children) walk(c);
  };
  walk(document.body);
  // hero geometry summary
  const g = (sel) => { const e = document.querySelector(sel); if (!e) return null;
    const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; };
  out.geo = {
    wordmark: g('.wordmark'), claim: g('.claim'), plate: g('.plate'),
    telemetry: g('.telemetry'), lens: g('.lens-block'), cta: g('.cta'),
    hero: g('.hero'),
  };
  out.plateCircles = document.querySelectorAll('.plate circle').length;
  out.docH = document.body.scrollHeight;
  out.viewports = +(document.body.scrollHeight / innerHeight).toFixed(2);
  return out;
}
"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])
        for w, h, name in [(375, 812, "375"), (768, 1024, "768"), (1440, 900, "1440")]:
            ctx = await b.new_context(viewport={"width": w, "height": h})
            pg = await ctx.new_page()
            await pg.goto(URL, wait_until="networkidle")
            await pg.wait_for_timeout(2600)
            res = await pg.evaluate(JS)
            print(f"== {name} == scrollW {res['scrollW']} clientW {res['clientW']} docH {res['docH']} ({res['viewports']} viewports)")
            if res["culprits"]:
                for c in res["culprits"][:12]:
                    print("  OVERFLOW:", json.dumps(c))
            print("  geo:", json.dumps(res["geo"]))
            await ctx.close()
        await b.close()

asyncio.run(main())
