from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    # Desktop viewport
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    page.goto('https://liv-clinic-jaeho19.netlify.app/ko', timeout=60000)
    page.wait_for_load_state('domcontentloaded')
    page.wait_for_timeout(3000)  # Wait for animations
    page.screenshot(path='/tmp/liv-homepage-desktop.png', full_page=True)
    print("Desktop screenshot saved: /tmp/liv-homepage-desktop.png")

    # Mobile viewport
    page2 = browser.new_page(viewport={'width': 390, 'height': 844})
    page2.goto('https://liv-clinic-jaeho19.netlify.app/ko', timeout=60000)
    page2.wait_for_load_state('domcontentloaded')
    page2.wait_for_timeout(3000)
    page2.screenshot(path='/tmp/liv-homepage-mobile.png', full_page=True)
    print("Mobile screenshot saved: /tmp/liv-homepage-mobile.png")

    browser.close()
    print("Done!")
