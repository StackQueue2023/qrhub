# STACK QUEUE TECHNOLOGIES – MULTI-COURSE QR LANDING PAGE SYSTEM

A premium, futuristic, animated, and mobile-responsive website and QR generation system for **Stack Queue Technologies**.

Supports **45 individual course QR codes** with **ONE common landing page design**, dynamically serving the exact course syllabus via URL query parameters (`?course=<id>`) while keeping the 5 core community, social, contact, and campus location access channels consistent.

---

## 🚀 Key Features

- **Futuristic Glassmorphic Theme:** Designed with Midnight Navy (`#10162F`), Electric Blue (`#4263EB`), Vibrant Cyan (`#00D4FF`), Soft Lavender (`#A78BFA`), and White. **Zero red or maroon used.**
- **Single Landing Page for 45 Courses:** Uses JavaScript `URLSearchParams` to detect `?course=<id>` and dynamically serve the official syllabus for that course.
- **Official Brand Assets & Proportions:** Uses the uploaded Stack Queue Technologies logo without any alteration or distortion.
- **Six Main Access Portals:**
  1. **Course Syllabus** (Dynamic PDF preview & download for scanned course)
  2. **WhatsApp Community** (`https://chat.whatsapp.com/Iy4KuFo2Ejq1fBpSuOQ7a7?s=cl&p=a&iam=2`)
  3. **Instagram** (`https://www.instagram.com/stackqueue_education/`)
  4. **LinkedIn** (`https://www.linkedin.com/company/stack-queue-education-2023/posts/?feedView=all`)
  5. **Contact Us** (`tel:+917305370425`)
  6. **Our Location** (`https://maps.app.goo.gl/jZsLpmfC7U6JE7fM6`)
- **Lightweight Particle Network:** Subtle interactive tech constellation background animation that automatically pauses when hidden and respects `prefers-reduced-motion`.
- **45-Course Interactive Directory:** Integrated modal with instant search and filtering across all 45 courses.
- **Python QR Generator with Error Correction H:** Generates high-definition QR code PNGs for all 45 courses and exports a complete CSV catalog.

---

## 📁 Project Structure

```text
STACK_QUEUE_QR_SYSTEM/
│
├── index.html                   # Main landing page (Netlify deployment root)
├── css/
│   └── style.css                # Futuristic glassmorphism styles & animations
├── js/
│   ├── config.js                # Centralized config for brand, links & 45 courses
│   └── script.js                # Dynamic course resolver, modal & particle engine
├── assets/
│   └── stack-queue-logo.png     # Official brand logo (unaltered)
├── syllabus/                    # 45 official course syllabus PDFs
│   ├── 01_c-programming.pdf
│   ├── 02_cpp-programming.pdf
│   ├── ...
│   └── 45_kids-python-coding.pdf
├── qr-generator/
│   ├── generate_qr.py           # Python QR code generator script
│   ├── courses.json             # 45 courses configuration & base URL
│   └── requirements.txt         # Dependencies (qrcode, pillow)
├── QR_Codes/                    # 45 generated high-res QR code PNGs
│   ├── QR_01_c-programming.png
│   ├── QR_02_cpp-programming.png
│   ├── ...
│   └── course_qr_list.csv       # Complete CSV catalog of all QR codes
└── README.md                    # Project documentation
```

---

## 🌐 Dynamic URL Parameter Format

Each QR code contains the public website URL with the course ID parameter:

| # | Course Name | URL Example |
|---|-------------|-------------|
| 1 | C Programming Foundation | `https://YOUR-SITE.netlify.app/?course=c-programming` |
| 2 | C++ Programming Mastery | `https://YOUR-SITE.netlify.app/?course=cpp-programming` |
| 3 | Java Programming Language | `https://YOUR-SITE.netlify.app/?course=java` |
| 4 | Python Programming | `https://YOUR-SITE.netlify.app/?course=python` |
| 5 | Data Structures & Algorithms | `https://YOUR-SITE.netlify.app/?course=dsa` |
| 6 | Full Stack Web Development | `https://YOUR-SITE.netlify.app/?course=full-stack-web` |
| 10 | MERN Stack Development | `https://YOUR-SITE.netlify.app/?course=mern-stack` |
| 14 | Data Science Masterclass | `https://YOUR-SITE.netlify.app/?course=data-science` |
| 15 | Data Analytics | `https://YOUR-SITE.netlify.app/?course=data-analytics` |
| 18 | Artificial Intelligence (AI) | `https://YOUR-SITE.netlify.app/?course=ai` (or `?course=ai-ml`) |
| 22 | AWS Cloud Computing | `https://YOUR-SITE.netlify.app/?course=cloud-computing` |
| 24 | DevOps Engineering | `https://YOUR-SITE.netlify.app/?course=devops` |
| 26 | Cybersecurity Specialist | `https://YOUR-SITE.netlify.app/?course=cybersecurity` |
| 30 | Flutter App Development Basics | `https://YOUR-SITE.netlify.app/?course=flutter-basics` |
| 32 | Figma UI/UX Design Fundamentals | `https://YOUR-SITE.netlify.app/?course=figma-uiux` |
| 39 | Tally Prime Accounting | `https://YOUR-SITE.netlify.app/?course=tally-prime` |
| 45 | Kids Python Programming Course | `https://YOUR-SITE.netlify.app/?course=kids-python-coding` |

*(Refer to `QR_Codes/course_qr_list.csv` for all 45 course links).*

---

## 🛠️ How to Generate QR Codes Locally

1. Open a terminal in the project directory:
   ```bash
   cd STACK_QUEUE_QR_SYSTEM/qr-generator
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Update your Netlify URL:
   - Edit `"baseUrl"` in `courses.json`:
     ```json
     "baseUrl": "https://your-custom-site.netlify.app"
     ```
   - Or run with the `--base-url` command-line flag:
     ```bash
     python generate_qr.py --base-url https://your-custom-site.netlify.app
     ```

4. The script will output:
   - 45 high-resolution PNG images in `QR_Codes/`
   - `QR_Codes/course_qr_list.csv` with course names, IDs, links, and filenames.

---

## ☁️ Netlify Deployment Guide

1. Log into [Netlify](https://app.netlify.com/).
2. Drag and drop the `QR Hub` or `STACK_QUEUE_QR_SYSTEM` folder directly onto the Netlify dashboard.
3. No build step or backend required (`index.html` is in the deployment root).
4. Once deployed, copy your assigned Netlify URL (e.g. `https://stackqueue-hub.netlify.app`).
5. Run the Python QR generator locally with that URL to produce all 45 production QR codes.

---

## 📞 Official Stack Queue Channels

- **WhatsApp:** [Join Community](https://chat.whatsapp.com/Iy4KuFo2Ejq1fBpSuOQ7a7?s=cl&p=a&iam=2)
- **Instagram:** [@stackqueue_education](https://www.instagram.com/stackqueue_education/)
- **LinkedIn:** [Stack Queue Education](https://www.linkedin.com/company/stack-queue-education-2023/posts/?feedView=all)
- **Contact:** [+91 73053 70425](tel:+917305370425)
- **Salem Campus:** [Google Maps Location](https://maps.app.goo.gl/jZsLpmfC7U6JE7fM6)
