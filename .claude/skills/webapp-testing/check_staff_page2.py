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

    # Scroll down to see second doctor
    page.evaluate("window.scrollTo(0, 2500)")
    page.wait_for_timeout(1000)

    # Screenshot of second doctor section
    page.screenshot(path='C:/dev/LIV_homepage/staff_page_screenshot2.png', full_page=False)
    print("Screenshot saved: C:/dev/LIV_homepage/staff_page_screenshot2.png")

    browser.close()
