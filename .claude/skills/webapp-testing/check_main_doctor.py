# -*- coding: utf-8 -*-
from playwright.sync_api import sync_playwright
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()

    print("Loading main page...")
    page.goto('http://localhost:3005/ko')
    page.wait_for_load_state('networkidle')

    # Scroll to Doctor section
    page.evaluate("window.scrollTo(0, 3000)")
    page.wait_for_timeout(1000)

    page.screenshot(path='C:/dev/LIV_homepage/main_doctor_section.png', full_page=False)
    print("Screenshot saved: main_doctor_section.png")

    # Check doctor name in the page
    content = page.content()
    if "김수영" in content:
        print("[OK] Doctor name is updated to '김수영'")
    elif "김리브" in content:
        print("[WARNING] Doctor name is still '김리브' - not updated!")
    else:
        print("[INFO] Could not find doctor name")

    browser.close()
