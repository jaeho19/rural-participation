# -*- coding: utf-8 -*-
from playwright.sync_api import sync_playwright
import time
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

with sync_playwright() as p:
    # iPhone 14 Pro viewport
    iphone = p.devices['iPhone 14 Pro']
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(**iphone)
    page = context.new_page()

    print(f"[Mobile Test] Device: iPhone 14 Pro")
    print(f"  - Viewport: {iphone['viewport']['width']}x{iphone['viewport']['height']}")
    print(f"  - User Agent: {iphone['user_agent'][:50]}...")

    print("\nLoading page...")
    page.goto('http://localhost:3000/ko')
    page.wait_for_load_state('networkidle')

    # Save screenshot
    page.screenshot(path='C:/dev/LIV_homepage/hero_screenshot_mobile.png', full_page=False)
    print("Screenshot saved: C:/dev/LIV_homepage/hero_screenshot_mobile.png")

    # Find video element
    video_element = page.locator('video').first

    if video_element.count() > 0:
        print("\n[OK] Video element found!")

        # Check video attributes
        video_info = page.evaluate('''() => {
            const video = document.querySelector('video');
            if (!video) return null;
            return {
                src: video.currentSrc || video.querySelector('source')?.src,
                paused: video.paused,
                muted: video.muted,
                autoplay: video.autoplay,
                loop: video.loop,
                playsInline: video.playsInline,
                currentTime: video.currentTime,
                duration: video.duration,
                readyState: video.readyState
            };
        }''')

        if video_info:
            print(f"\n[Video Info]")
            print(f"  - src: {video_info['src']}")
            print(f"  - paused: {video_info['paused']}")
            print(f"  - muted: {video_info['muted']}")
            print(f"  - autoplay: {video_info['autoplay']}")
            print(f"  - loop: {video_info['loop']}")
            print(f"  - playsInline: {video_info['playsInline']}")
            print(f"  - currentTime: {video_info['currentTime']:.2f}s")
            dur = video_info.get('duration')
            if dur and dur > 0:
                print(f"  - duration: {dur:.2f}s")
            print(f"  - readyState: {video_info['readyState']} (4=ready)")

            # Wait and check currentTime change
            print("\nWaiting 2 seconds to check playback...")
            time.sleep(2)

            video_info_after = page.evaluate('''() => {
                const video = document.querySelector('video');
                return { currentTime: video.currentTime, paused: video.paused };
            }''')

            print(f"\n[After 2 seconds]")
            print(f"  - currentTime: {video_info_after['currentTime']:.2f}s")
            print(f"  - paused: {video_info_after['paused']}")

            time_diff = video_info_after['currentTime'] - video_info['currentTime']
            if time_diff > 0 and not video_info_after['paused']:
                print(f"\n[SUCCESS] Mobile video is playing! (+{time_diff:.2f}s)")
            elif video_info_after['paused']:
                print(f"\n[WARNING] Video is paused on mobile.")
            else:
                print(f"\n[WARNING] Video playback not progressing on mobile.")
    else:
        print("[ERROR] Video element not found on mobile.")

    browser.close()
