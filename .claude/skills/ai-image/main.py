#!/usr/bin/env python3
"""AI Image Generation using OpenAI's gpt-image-1 model."""

import argparse
import base64
import os
import sys
from pathlib import Path

try:
    from openai import OpenAI
except ImportError:
    print("Error: openai package not installed. Run: pip install openai>=2.7.1")
    sys.exit(1)


SIZES = {
    "square": "1024x1024",
    "vertical": "1024x1536",
    "horizontal": "1536x1024",
}

THEME_PROMPTS = {
    "ghibli": "in Studio Ghibli animation style, whimsical, dreamlike, soft colors, hand-drawn aesthetic",
    "futuristic": "in futuristic sci-fi style, sleek designs, neon lights, cyberpunk aesthetic",
    "pixar": "in Pixar 3D animation style, vibrant colors, expressive, high quality rendering",
    "oil-paint": "in classical oil painting style, rich textures, visible brushstrokes, masterful composition",
    "chinese-paint": "in traditional Chinese ink painting style, delicate brushwork, minimalist, elegant",
}


def generate_image(prompt: str, style: str, theme: str | None, output: str) -> str:
    """Generate an image using OpenAI's gpt-image-1 model."""
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        print("Error: OPENAI_API_KEY environment variable not set")
        sys.exit(1)

    client = OpenAI(api_key=api_key)

    # Add theme to prompt if specified
    full_prompt = prompt
    if theme and theme in THEME_PROMPTS:
        full_prompt = f"{prompt}, {THEME_PROMPTS[theme]}"

    size = SIZES.get(style, SIZES["square"])

    print(f"Generating image...")
    print(f"  Prompt: {full_prompt[:100]}...")
    print(f"  Size: {size}")

    try:
        response = client.images.generate(
            model="gpt-image-1",
            prompt=full_prompt,
            size=size,
            response_format="b64_json",
            n=1,
        )

        # Decode and save image
        image_data = base64.b64decode(response.data[0].b64_json)

        output_path = Path(output)
        output_path.parent.mkdir(parents=True, exist_ok=True)

        with open(output_path, "wb") as f:
            f.write(image_data)

        print(f"Image saved to: {output_path.absolute()}")
        return str(output_path.absolute())

    except Exception as e:
        print(f"Error generating image: {e}")
        sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description="Generate AI images using OpenAI gpt-image-1")
    parser.add_argument("--prompt", required=True, help="Image generation prompt")
    parser.add_argument("--style", choices=["square", "vertical", "horizontal"],
                       default="square", help="Image aspect ratio")
    parser.add_argument("--theme", choices=["ghibli", "futuristic", "pixar", "oil-paint", "chinese-paint"],
                       help="Artistic theme to apply")
    parser.add_argument("--output", default="./generated_image.png", help="Output file path")

    args = parser.parse_args()
    generate_image(args.prompt, args.style, args.theme, args.output)


if __name__ == "__main__":
    main()
