#!/usr/bin/env python3
"""
STACK QUEUE TECHNOLOGIES - 45 COURSE QR GENERATOR
===================================================
Generates high-definition QR codes for all 45 Stack Queue courses.
Each QR code encodes the Netlify landing page URL with the unique course ID parameter:
Example: https://stackqueue-hub.netlify.app/?course=python

Features:
- Configurable base URL (via courses.json or --base-url CLI argument)
- Error correction level H (30% error recovery)
- High-resolution PNG output in QR_Codes/
- Generates QR_Codes/course_qr_list.csv with complete mapping
- No direct PDF links encoded; no localhost/private IP addresses encoded
"""

import os
import sys
import json
import csv
import argparse
import qrcode
from qrcode.constants import ERROR_CORRECT_H

# Default fallback base URL if courses.json is missing or not provided
DEFAULT_BASE_URL = "https://stackqueue-hub.netlify.app"

def parse_args():
    parser = argparse.ArgumentParser(
        description="Generate 45 course QR codes for Stack Queue Technologies."
    )
    parser.add_argument(
        "--base-url",
        "-u",
        dest="base_url",
        default=None,
        help="Public Netlify website URL (e.g. https://stackqueue.netlify.app)"
    )
    parser.add_argument(
        "--config",
        "-c",
        dest="config_path",
        default=os.path.join(os.path.dirname(__file__), "courses.json"),
        help="Path to courses.json file"
    )
    parser.add_argument(
        "--output-dir",
        "-o",
        dest="output_dir",
        default=os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "QR_Codes")),
        help="Destination directory for QR code images and CSV catalog"
    )
    return parser.parse_args()

def load_config(config_path):
    if not os.path.exists(config_path):
        raise FileNotFoundError(f"Configuration file not found: {config_path}")
    with open(config_path, "r", encoding="utf-8") as f:
        return json.load(f)

def generate_qr_codes(base_url, courses, output_dir):
    os.makedirs(output_dir, exist_ok=True)
    
    # Strip any trailing slash from base URL
    base_url = base_url.rstrip("/")
    
    print("=" * 70)
    print("STACK QUEUE TECHNOLOGIES - QR CODE GENERATOR")
    print("=" * 70)
    print(f"Base Landing Page URL : {base_url}")
    print(f"Output Directory       : {output_dir}")
    print(f"Total Courses to Build : {len(courses)}")
    print(f"Error Correction Level : H (High - 30% recovery)")
    print("-" * 70)
    
    csv_rows = []
    
    for course in courses:
        no = course.get("no", 0)
        cid = course.get("id")
        name = course.get("name")
        category = course.get("category", "General")
        
        # QR encodes public Netlify URL with course query param
        target_url = f"{base_url}/?course={cid}"
        filename = f"QR_{no:02d}_{cid}.png"
        filepath = os.path.join(output_dir, filename)
        
        # Initialize QR code generator with Level H
        qr = qrcode.QRCode(
            version=None,
            error_correction=ERROR_CORRECT_H,
            box_size=12,
            border=4
        )
        qr.add_data(target_url)
        qr.make(fit=True)
        
        # Brand styling: Midnight navy modules on crisp pure white background
        img = qr.make_image(
            fill_color="#10162F",
            back_color="#FFFFFF"
        )
        img.save(filepath, "PNG")
        
        print(f"[{no:02d}/45] Generated: {filename} -> {target_url}")
        
        csv_rows.append({
            "Course No": no,
            "Course Name": name,
            "Course ID": cid,
            "Category": category,
            "Target URL": target_url,
            "QR Filename": filename
        })
    
    # Generate CSV catalog
    csv_path = os.path.join(output_dir, "course_qr_list.csv")
    with open(csv_path, "w", newline="", encoding="utf-8") as csvfile:
        fieldnames = ["Course No", "Course Name", "Course ID", "Category", "Target URL", "QR Filename"]
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(csv_rows)
        
    print("-" * 70)
    print(f"SUCCESS: Generated {len(courses)} QR codes in {output_dir}")
    print(f"CSV catalog saved to: {csv_path}")
    print("=" * 70)

def main():
    args = parse_args()
    config = load_config(args.config_path)
    
    # Determine base URL: CLI option > courses.json > default
    base_url = args.base_url or config.get("baseUrl") or DEFAULT_BASE_URL
    courses = config.get("courses", [])
    
    if not courses:
        print("ERROR: No courses found in configuration file!")
        sys.exit(1)
        
    generate_qr_codes(base_url, courses, args.output_dir)

if __name__ == "__main__":
    main()
