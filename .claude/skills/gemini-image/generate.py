#!/usr/bin/env python3
"""Image Generation using Google Gemini API (Imagen 3.0 Pro)."""

import argparse
import base64
import os
import sys
from pathlib import Path

try:
    from google import genai
    from google.genai import types
except ImportError:
    print("Installing google-genai...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "google-genai", "-q"])
    from google import genai
    from google.genai import types


def generate_image(prompt: str, output: str, api_key: str, aspect_ratio: str = "16:9") -> str:
    """Generate an image using Google Imagen 3.0 Pro."""

    client = genai.Client(api_key=api_key)

    print(f"Generating image with Imagen 3.0 Pro...")
    print(f"  Prompt: {prompt[:100]}...")
    print(f"  Aspect Ratio: {aspect_ratio}")

    try:
        response = client.models.generate_images(
            model='imagen-3.0-generate-002',
            prompt=prompt,
            config=types.GenerateImagesConfig(
                number_of_images=1,
                aspect_ratio=aspect_ratio,
                safety_filter_level="BLOCK_MEDIUM_AND_ABOVE",
            )
        )

        # Save image
        output_path = Path(output)
        output_path.parent.mkdir(parents=True, exist_ok=True)

        if response.generated_images:
            image = response.generated_images[0]
            image.image.save(str(output_path))
            print(f"Image saved to: {output_path.absolute()}")
            return str(output_path.absolute())
        else:
            print("No image generated")
            sys.exit(1)

    except Exception as e:
        print(f"Error generating image: {e}")
        # Try with gemini-2.0-flash as fallback
        print("Trying alternative model (Gemini 2.0 Flash)...")
        try:
            response = client.models.generate_content(
                model="gemini-2.0-flash-exp",
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_modalities=["IMAGE", "TEXT"],
                )
            )

            for part in response.candidates[0].content.parts:
                if part.inline_data is not None:
                    output_path = Path(output)
                    output_path.parent.mkdir(parents=True, exist_ok=True)

                    image_data = part.inline_data.data
                    with open(output_path, "wb") as f:
                        f.write(image_data)

                    print(f"Image saved to: {output_path.absolute()}")
                    return str(output_path.absolute())

        except Exception as e2:
            print(f"Fallback also failed: {e2}")
            sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description="Generate images using Google Imagen 3.0 Pro")
    parser.add_argument("--prompt", required=True, help="Image generation prompt")
    parser.add_argument("--output", default="./generated_image.png", help="Output file path")
    parser.add_argument("--api-key", required=True, help="Gemini API key")
    parser.add_argument("--aspect-ratio", default="16:9",
                        choices=["1:1", "3:4", "4:3", "9:16", "16:9"],
                        help="Image aspect ratio (default: 16:9)")

    args = parser.parse_args()
    generate_image(args.prompt, args.output, args.api_key, args.aspect_ratio)


if __name__ == "__main__":
    main()
