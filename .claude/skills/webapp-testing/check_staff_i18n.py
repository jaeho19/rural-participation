# -*- coding: utf-8 -*-
from playwright.sync_api import sync_playwright
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()

    # Korean page
    print("=== Korean Page ===")
    page.goto('http://localhost:3005/ko/about/staff')
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='C:/dev/LIV_homepage/staff_ko.png', full_page=False)
    print("Screenshot saved: staff_ko.png")

    # English page
    print("\n=== English Page ===")
    page.goto('http://localhost:3005/en/about/staff')
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='C:/dev/LIV_homepage/staff_en.png', full_page=False)
    print("Screenshot saved: staff_en.png")

    # Japanese page
    print("\n=== Japanese Page ===")
    page.goto('http://localhost:3005/ja/about/staff')
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='C:/dev/LIV_homepage/staff_ja.png', full_page=False)
    print("Screenshot saved: staff_ja.png")

    browser.close()
    print("\nAll screenshots captured successfully!")
