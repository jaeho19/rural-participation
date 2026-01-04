#!/usr/bin/env python3
"""Create smooth animations from static images using PIL and moviepy."""

import argparse
import sys
from pathlib import Path

try:
    from PIL import Image, ImageFilter, ImageEnhance
    import numpy as np
except ImportError:
    print("Installing required packages...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow", "numpy", "-q"])
    from PIL import Image, ImageFilter, ImageEnhance
    import numpy as np

try:
    from moviepy.editor import ImageClip, CompositeVideoClip, concatenate_videoclips
    import moviepy.video.fx.all as vfx
except ImportError:
    print("Installing moviepy...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "moviepy", "-q"])
    from moviepy.editor import ImageClip, CompositeVideoClip, concatenate_videoclips
    import moviepy.video.fx.all as vfx


def create_ken_burns_animation(image_path: str, output_path: str, duration: float = 6.0, fps: int = 30):
    """Create a Ken Burns style zoom/pan animation from a static image."""

    print(f"Creating animation from: {image_path}")

    # Load image
    img = Image.open(image_path)
    img_array = np.array(img)

    # Create base clip
    clip = ImageClip(img_array, duration=duration)

    # Get dimensions
    w, h = clip.size

    # Create zoom effect (start zoomed in, slowly zoom out)
    def zoom_effect(get_frame, t):
        # Start at 1.15x zoom, end at 1.0x
        zoom = 1.15 - (0.15 * t / duration)

        frame = get_frame(t)

        # Calculate crop dimensions
        new_w = int(w / zoom)
        new_h = int(h / zoom)

        # Center crop
        x1 = (w - new_w) // 2
        y1 = (h - new_h) // 2
        x2 = x1 + new_w
        y2 = y1 + new_h

        # Crop and resize
        cropped = frame[y1:y2, x1:x2]

        # Resize back to original dimensions
        from PIL import Image as PILImage
        pil_img = PILImage.fromarray(cropped)
        pil_img = pil_img.resize((w, h), PILImage.LANCZOS)

        return np.array(pil_img)

    # Apply zoom effect
    animated_clip = clip.fl(zoom_effect)

    # Add subtle fade in/out
    animated_clip = animated_clip.fadein(0.5).fadeout(0.5)

    # Create output directory if needed
    output_file = Path(output_path)
    output_file.parent.mkdir(parents=True, exist_ok=True)

    # Write video
    print(f"Writing animation to: {output_path}")
    animated_clip.write_videofile(
        str(output_path),
        fps=fps,
        codec='libx264',
        audio=False,
        preset='medium',
        bitrate='2000k',
        logger=None
    )

    print(f"Animation created: {output_path}")
    return output_path


def create_subtle_motion(image_path: str, output_path: str, duration: float = 8.0, fps: int = 30):
    """Create subtle floating/breathing motion animation."""

    print(f"Creating subtle motion animation from: {image_path}")

    # Load image
    img = Image.open(image_path)

    # Ensure RGB
    if img.mode != 'RGB':
        img = img.convert('RGB')

    img_array = np.array(img)

    # Create base clip
    clip = ImageClip(img_array, duration=duration)

    w, h = clip.size

    def subtle_motion(get_frame, t):
        import math

        frame = get_frame(t)

        # Subtle zoom oscillation (breathing effect)
        zoom = 1.0 + 0.03 * math.sin(2 * math.pi * t / duration)

        # Subtle horizontal drift
        drift_x = int(10 * math.sin(2 * math.pi * t / duration))
        drift_y = int(5 * math.cos(2 * math.pi * t / duration))

        # Calculate crop
        new_w = int(w / zoom)
        new_h = int(h / zoom)

        x1 = max(0, (w - new_w) // 2 + drift_x)
        y1 = max(0, (h - new_h) // 2 + drift_y)
        x2 = min(w, x1 + new_w)
        y2 = min(h, y1 + new_h)

        # Adjust if out of bounds
        if x2 > w:
            x1 = w - new_w
            x2 = w
        if y2 > h:
            y1 = h - new_h
            y2 = h
        if x1 < 0:
            x1 = 0
            x2 = new_w
        if y1 < 0:
            y1 = 0
            y2 = new_h

        cropped = frame[y1:y2, x1:x2]

        from PIL import Image as PILImage
        pil_img = PILImage.fromarray(cropped)
        pil_img = pil_img.resize((w, h), PILImage.LANCZOS)

        return np.array(pil_img)

    animated_clip = clip.fl(subtle_motion)

    # Create seamless loop by crossfading start and end
    animated_clip = animated_clip.crossfadein(0.5).crossfadeout(0.5)

    output_file = Path(output_path)
    output_file.parent.mkdir(parents=True, exist_ok=True)

    print(f"Writing animation to: {output_path}")
    animated_clip.write_videofile(
        str(output_path),
        fps=fps,
        codec='libx264',
        audio=False,
        preset='medium',
        bitrate='2000k',
        logger=None
    )

    print(f"Animation created: {output_path}")
    return output_path


def main():
    parser = argparse.ArgumentParser(description="Create animation from static image")
    parser.add_argument("--input", required=True, help="Input image path")
    parser.add_argument("--output", required=True, help="Output video path")
    parser.add_argument("--duration", type=float, default=6.0, help="Animation duration in seconds")
    parser.add_argument("--style", choices=["ken-burns", "subtle"], default="subtle",
                       help="Animation style")
    parser.add_argument("--fps", type=int, default=30, help="Frames per second")

    args = parser.parse_args()

    if args.style == "ken-burns":
        create_ken_burns_animation(args.input, args.output, args.duration, args.fps)
    else:
        create_subtle_motion(args.input, args.output, args.duration, args.fps)


if __name__ == "__main__":
    main()
