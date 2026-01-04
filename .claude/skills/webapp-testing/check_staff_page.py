# -*- coding: utf-8 -*-
from playwright.sync_api import sync_playwright
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()

    print("Loading staff page...")
    page.goto('http://localhost:3005/ko/about/staff')
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(2000)

    # Full page screenshot
    page.screenshot(path='C:/dev/LIV_homepage/staff_page_screenshot.png', full_page=True)
    print("Screenshot saved: C:/dev/LIV_homepage/staff_page_screenshot.png")

    # Check page title
    title = page.title()
    print(f"Page title: {title}")

    # Check for error
    content = page.content()
    if "Internal Server Error" in content or "Error" in content[:500]:
        print("[ERROR] Page has an error!")
        print(content[:1000])
    else:
        print("[OK] Page loaded successfully")

    browser.close()
