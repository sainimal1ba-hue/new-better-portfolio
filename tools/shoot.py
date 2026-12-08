#!/usr/bin/env python3
# tools/shoot.py — screenshot the built site like the critic will:
# 1440x900 and 375x812, normal + reduced motion, capture console errors.
import asyncio, sys
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4333/"
OUT = "/tmp/shots"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        errors = []

        # desktop
        ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        page.on("console", lambda m: errors.append(f"[console:{m.type}] {m.text}") if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: errors.append(f"[pageerror] {e}"))
        await page.goto(URL, wait_until="networkidle")
        await page.wait_for_timeout(3200)
        await page.screenshot(path=f"{OUT}/01-hero-1440.png")
        # scroll through the page
        height = await page.evaluate("document.body.scrollHeight")
        for i, y in enumerate(range(900, height, 700)):
            await page.evaluate(f"window.scrollTo(0,{y})")
            await page.wait_for_timeout(420)
            await page.screenshot(path=f"{OUT}/02-scroll-{i:02d}-1440.png")
        # lens test (the radio input is visually hidden; drive it like a keyboard would)
        async def set_lens(value):
            await page.evaluate(
                """(v) => {
                  const input = document.querySelector(`input[name=lens][value=${JSON.stringify(v)}]`);
                  input.checked = true;
                  input.dispatchEvent(new Event('input', { bubbles: true }));
                  input.dispatchEvent(new Event('change', { bubbles: true }));
                }""",
                value,
            )
        await page.evaluate("window.scrollTo(0,0)")
        await page.wait_for_timeout(300)
        await set_lens("protan")
        await page.wait_for_timeout(500)
        await page.screenshot(path=f"{OUT}/03-lens-protan-1440.png")
        await set_lens("none")
        await ctx.close()

        # mobile
        ctx2 = await browser.new_context(viewport={"width": 375, "height": 812})
        page2 = await ctx2.new_page()
        page2.on("console", lambda m: errors.append(f"[console:{m.type}] {m.text}") if m.type in ("error", "warning") else None)
        await page2.goto(URL, wait_until="networkidle")
        await page2.wait_for_timeout(2800)
        await page2.screenshot(path=f"{OUT}/04-hero-375.png")
        h2 = await page2.evaluate("document.body.scrollHeight")
        overflow = await page2.evaluate(
            "document.documentElement.scrollWidth > document.documentElement.clientWidth + 1"
        )
        for i, y in enumerate(range(700, h2, 640)):
            await page2.evaluate(f"window.scrollTo(0,{y})")
            await page2.wait_for_timeout(380)
            await page2.screenshot(path=f"{OUT}/05-scroll-{i:02d}-375.png")
        print("horizontal overflow at 375:", overflow)
        await ctx2.close()

        # reduced motion desktop
        ctx3 = await browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        page3 = await ctx3.new_page()
        page3.on("pageerror", lambda e: errors.append(f"[pageerror-rm] {e}"))
        await page3.goto(URL, wait_until="networkidle")
        await page3.wait_for_timeout(1200)
        await page3.screenshot(path=f"{OUT}/06-reduced-hero-1440.png")
        await page3.evaluate("window.scrollTo(0, 2400)")
        await page3.wait_for_timeout(500)
        await page3.screenshot(path=f"{OUT}/07-reduced-mid-1440.png")
        await ctx3.close()

        # 404
        ctx4 = await browser.new_context(viewport={"width": 1440, "height": 900})
        page4 = await ctx4.new_page()
        await page4.goto(URL + "no-such-rule", wait_until="networkidle")
        await page4.wait_for_timeout(1200)
        await page4.screenshot(path=f"{OUT}/08-404-1440.png")
        await ctx4.close()

        await browser.close()
        if errors:
            print("\n".join(errors))
        else:
            print("no console errors / page errors")

asyncio.run(main())
