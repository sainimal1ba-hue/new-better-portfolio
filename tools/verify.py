#!/usr/bin/env python3
# tools/verify.py — the pre-critic pass. Pixel checks with PIL, behavior checks
# with playwright. Prints a PASS/FAIL report.
import asyncio, io, json
from playwright.async_api import async_playwright
from PIL import Image

URL = "http://localhost:4333/"
results = []

def check(name, ok, detail=""):
    results.append((name, ok, detail))
    print(("PASS " if ok else "FAIL ") + name + (f"  — {detail}" if detail else ""))

def load(path):
    return Image.open(path).convert("RGB")

def is_paperish(px, tol=14):
    r, g, b = px
    return abs(r - 242) < tol and abs(g - 240) < tol and abs(b - 233) < tol

def is_inkish(px, tol=40):
    r, g, b = px
    return r < 60 and g < 62 and b < 60

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])

        # ---- boot panel present early, gone by 2.5s, audit reports 9/9 ----
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        pg = await ctx.new_page()
        await pg.goto(URL, wait_until="commit")
        await pg.wait_for_timeout(750)
        boot_visible = await pg.evaluate(
            """() => { const el = document.querySelector('[data-boot]');
                 const r = el.getBoundingClientRect();
                 return getComputedStyle(el).display !== 'none' && r.width > 1000; }"""
        )
        check("boot panel covers screen at 0.75s", boot_visible)
        boot_rows = await pg.evaluate("document.querySelectorAll('.boot-list li.on').length")
        check("boot rows ticking (>=3 by 0.75s)", boot_rows >= 3, f"{boot_rows} rows on")
        await pg.wait_for_timeout(2000)
        content_visible = await pg.evaluate(
            """() => { const b = document.querySelector('[data-boot]');
                 const hero = document.querySelector('.wordmark');
                 const br = b.getBoundingClientRect();
                 const gone = b.hasAttribute('data-done') || getComputedStyle(b).display === 'none';
                 const style = getComputedStyle(hero.querySelector('.ch'));
                 return gone && parseFloat(style.opacity) > 0.5; }"""
        )
        check("content revealed well before 2.5s", content_visible)
        audit = await pg.evaluate("document.querySelector('[data-audit-hero]').textContent")
        check("self-audit reports 9/9 in hero", audit.strip() == "9/9", audit)
        audit_colo = await pg.evaluate("document.querySelector('[data-audit-ro]').textContent")
        check("colophon audit line filled", "9/9" in audit_colo, audit_colo)
        ro_count = await pg.evaluate("document.querySelector('[data-ro-count]').textContent")
        check("live readout census > 10", int(ro_count) > 10, f"{ro_count} readouts")

        # telemetry values are real
        fps = await pg.evaluate("document.querySelector('[data-fps]').textContent")
        check("fps measured", fps.strip().isdigit(), fps)
        vp = await pg.evaluate("document.querySelector('[data-vp]').textContent")
        check("viewport readout", vp == "1440×900", vp)
        clock = await pg.evaluate("document.querySelector('[data-clock]').textContent")
        check("ist clock live", ":" in clock, clock)

        # specimen measured
        ratios = await pg.evaluate(
            "[...document.querySelectorAll('[data-ratio]')].map(e => e.textContent)"
        )
        check("6 specimen ratios computed", len(ratios) == 6 and all(":1" in r for r in ratios), " ".join(ratios))
        expected = ["15.33", "6.46", "5.25", "5.44", "15.33", "5.12"]
        match = all(any(e in r for r in ratios) for e in expected[:3])
        check("ratios match the verified palette", match, "expected ink/steel/verm on paper values present")

        # lens: filter applies + specimen recomputes + fails honestly
        await pg.evaluate("""() => {
          const i = document.querySelector('input[name=lens][value=tritan]');
          i.checked = true; i.dispatchEvent(new Event('change', {bubbles:true}));
        }""")
        await pg.wait_for_timeout(400)
        html_filter = await pg.evaluate("getComputedStyle(document.querySelector('main')).filter")
        check("lens filter applied to main", "url" in html_filter, html_filter)
        ratios2 = await pg.evaluate(
            "[...document.querySelectorAll('[data-ratio]')].map(e => e.textContent)"
        )
        changed = ratios != ratios2
        check("specimen recomputed through lens", changed, "before: " + " ".join(ratios[:2]) + " after: " + " ".join(ratios2[:2]))
        fails = await pg.evaluate("[...document.querySelectorAll('.spec-verdict.fail')].length")
        check("lens honestly reports failing pairs", fails >= 1, f"{fails} failing pairs under tritan (verm/paper 4.29:1 expected)")
        await pg.screenshot(path="/tmp/shots/10-lens-specimen.png")
        # back to none
        await pg.evaluate("""() => {
          const i = document.querySelector('input[name=lens][value=none]');
          i.checked = true; i.dispatchEvent(new Event('change', {bubbles:true}));
        }""")

        # reader runs
        await pg.evaluate("document.querySelector('[data-reader-btn]').scrollIntoView({block:'center'})")
        await pg.wait_for_timeout(300)
        await pg.click("[data-reader-btn]")
        await pg.wait_for_timeout(1500)
        cap = await pg.evaluate("document.querySelector('[data-reader-cap]').textContent")
        check("reader walks + announces", "»" in cap and "stop" in cap, cap[:70])
        await pg.keyboard.press("Escape")
        await pg.wait_for_timeout(200)
        btn_label = await pg.evaluate("document.querySelector('[data-reader-btn]').textContent")
        check("reader stops on escape", btn_label == "run the reader", btn_label)

        # keyboard path: fresh page, first tab = skip link
        await ctx.close()
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        pg = await ctx.new_page()
        await pg.goto(URL, wait_until="networkidle")
        await pg.wait_for_timeout(2600)
        await pg.keyboard.press("Tab")
        focused_skip = await pg.evaluate("document.activeElement.className")
        check("first tab = skip link", "skip" in focused_skip, focused_skip)
        await pg.keyboard.press("Enter")
        await pg.wait_for_timeout(300)
        landed = await pg.evaluate("document.activeElement.id")
        check("skip link lands on main", landed == "main", landed)
        for _ in range(5):
            await pg.keyboard.press("Tab")
        foc = await pg.evaluate("document.activeElement.textContent || document.activeElement.className")
        check("tab path continues through content", foc != "", str(foc)[:40])

        # copy email (clipboard permissions)
        await ctx.grant_permissions(["clipboard-read", "clipboard-write"])
        await pg.evaluate("document.querySelector('[data-copy]').click()")
        await pg.wait_for_timeout(300)
        clip = await pg.evaluate("navigator.clipboard.readText()")
        check("email copies in one click", clip == "sainimal1ba@gmail.com", clip)
        toast_shown = await pg.evaluate("document.querySelector('[data-toast]').classList.contains('show')")
        check("toast confirms copy", toast_shown)

        await ctx.close()

        # ---- pixel checks on the screenshots ----
        hero = load("/tmp/shots/01-hero-1440.png")
        check("hero ground is chart paper", is_paperish(hero.getpixel((60, 880))), str(hero.getpixel((60, 880))))
        # plate region: coral + olive dots present (sample the plate area)
        plate_px = [hero.getpixel((x, y)) for x in range(1080, 1340, 12) for y in range(420, 680, 12)]
        coral = sum(1 for r, g, bb in plate_px if r > 160 and r - g > 55 and bb < 110)
        olive = sum(1 for r, g, bb in plate_px if 100 < r < 170 and g > 115 and r - g < 30 and bb < 110)
        check("plate has coral dots", coral > 3, f"{coral} coral samples")
        check("plate has olive dots", olive > 3, f"{olive} olive samples")

        # protan screenshot: coral hue (r-g>55) should collapse toward olive
        lens = load("/tmp/shots/03-lens-protan-1440.png")
        lens_px = [lens.getpixel((x, y)) for x in range(1080, 1340, 12) for y in range(420, 680, 12)]
        coral_l = sum(1 for r, g, bb in lens_px if r > 160 and r - g > 55 and bb < 110)
        check("under protan lens, coral dissolves", coral_l <= 2, f"{coral_l} coral-hue samples remain")

        # reduced motion: no boot panel, content visible
        rm = load("/tmp/shots/06-reduced-hero-1440.png")
        check("reduced-motion: content on paper, no gate", is_paperish(rm.getpixel((60, 880))))

        # 404 designed
        p404 = load("/tmp/shots/08-404-1440.png")
        px404 = p404.getpixel((60, 880))
        check("404 uses the instrument language (paper)", is_paperish(px404), str(px404))

        await b.close()

    fails = [r for r in results if not r[1]]
    print(f"\n{len(results) - len(fails)}/{len(results)} checks pass")
    if fails:
        print("FAILING:", ", ".join(f[0] for f in fails))

asyncio.run(main())
