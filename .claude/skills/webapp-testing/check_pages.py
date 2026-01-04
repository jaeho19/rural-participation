from playwright.sync_api import sync_playwright
import os

# 스크린샷 저장 디렉토리
screenshot_dir = '/tmp/liv-screenshots'
os.makedirs(screenshot_dir, exist_ok=True)

pages_to_check = [
    ('ko', 'Main Page (Korean)'),
    ('ko/lifting', 'Lifting'),
    ('ko/antiaging', 'Anti-aging'),
    ('ko/contact', 'Contact'),
    ('ko/signature', 'Signature'),
    ('ko/medical', 'Medical Info'),
    ('ko/about', 'About'),
    ('ko/about/staff', 'Staff'),
    ('ko/laser', 'Laser'),
]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})

    for path, name in pages_to_check:
        url = f'http://localhost:3001/{path}'
        print(f'Checking: {name} ({url})')

        try:
            page.goto(url, timeout=30000)
            page.wait_for_load_state('networkidle', timeout=10000)

            # 스크린샷 저장
            filename = path.replace('/', '-') or 'home'
            screenshot_path = f'{screenshot_dir}/{filename}.png'
            page.screenshot(path=screenshot_path, full_page=True)
            print(f'  OK - Screenshot saved: {screenshot_path}')

        except Exception as e:
            print(f'  ERROR: {e}')

    browser.close()
    print(f'\nAll screenshots saved to: {screenshot_dir}')
