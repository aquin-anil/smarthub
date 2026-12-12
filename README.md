# ✦ HubSmart

<div align="center">

# HUBSMART

### YOUR DIGITAL UNIVERSE. ONE SMART DIRECTORY.

A curated collection of software, infrastructure, web applications, and digital projects built by **[Aquin Anil](https://v0-aquin.vercel.app/)**.

[![Static Website](https://img.shields.io/badge/WEBSITE-STATIC-171717?style=for-the-badge)](https://vercel.com/)
[![Vanilla JavaScript](https://img.shields.io/badge/JAVASCRIPT-VANILLA-f0c75e?style=for-the-badge&logo=javascript&logoColor=171717)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Zero Dependencies](https://img.shields.io/badge/DEPENDENCIES-ZERO-16865b?style=for-the-badge)](#technology-stack)
[![MIT License](https://img.shields.io/badge/LICENSE-MIT-yellow?style=for-the-badge)](LICENSE)
[![Deploy](https://img.shields.io/badge/DEPLOY-VERCEL-171717?style=for-the-badge&logo=vercel)](https://vercel.com/)

**SIMPLE. FAST. ORGANIZED.**

[Features](#-01--features) · [Technology](#-02--technology-stack) · [Installation](#-06--quick-start) · [Deployment](#-07--deployment) · [License](#-10--license)

</div>

---

## ◈ 01 — Overview

**HubSmart** is a centralized digital project directory designed to bring multiple web applications, software tools, infrastructure projects, and online platforms together in one organized destination.

From developer utilities and educational platforms to Minecraft communities and personal projects, HubSmart makes discovering and accessing projects effortless.

### Design Philosophy

HubSmart follows a **Paper & Ink** design language.

| Element | Design Direction |
|:---|:---|
| Visual identity | Paper & Ink |
| Background | Warm paper |
| Typography | Editorial serif + modern sans-serif |
| Accent | Vermilion |
| Metadata | Monospace |
| Experience | Minimal, responsive, interactive |

### Core Principles

- Lightweight and fast.
- Simple and intuitive navigation.
- Zero runtime dependencies.
- No build process.
- Easy project management.
- Responsive across devices.
- Open-source and customizable.

---

## ◈ 02 — Features

<table>
<tr>
<td width="50%">

### ⚡ Instant Search

Find projects instantly with live search and category filtering.

</td>
<td width="50%">

### ⌘ Command Palette

Access project search using `Ctrl + K` or `⌘ + K`.

</td>
</tr>
<tr>
<td width="50%">

### ▤ Ledger View

Explore projects through an interactive directory table.

</td>
<td width="50%">

### ▦ Grid View

Browse projects through an organized card-based layout.

</td>
</tr>
<tr>
<td width="50%">

### ◈ Admin Dashboard

Manage projects through a dedicated administration interface.

</td>
<td width="50%">

### ⇅ Project Management

Add, edit, delete, reorder, and feature projects.

</td>
</tr>
<tr>
<td width="50%">

### ⇄ Data Management

Import, export, and copy project data as JavaScript.

</td>
<td width="50%">

### ◉ Responsive Design

Optimized for desktop, tablet, and mobile devices.

</td>
</tr>
</table>

### Additional Capabilities

- Zero runtime dependencies.
- Self-hosted typography.
- SVG-based illustrations.
- Keyboard navigation.
- Reduced-motion accessibility.
- Browser-based data persistence.
- JSON import and export.
- Static hosting compatibility.

---

## ◈ 03 — Technology Stack

| Technology | Purpose |
|:---|:---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| Vanilla JavaScript | Application functionality |
| SVG | Scalable illustrations |
| JSON | Data import and export |
| localStorage | Browser-based persistence |
| Vercel | Deployment and hosting |

### Architecture Highlights

- No React.
- No Next.js.
- No external JavaScript runtime libraries.
- No backend required.
- No compilation or build process.
- No package installation required.

---

## ◈ 04 — System Architecture

```mermaid
flowchart TB
    USER([USER])

    subgraph PUBLIC["PUBLIC EXPERIENCE"]
        HOME[Homepage]
        SEARCH[Project Search]
        LEDGER[Ledger View]
        GRID[Grid View]
    end

    subgraph ADMIN["ADMINISTRATION"]
        DASH[Admin Dashboard]
        CRUD[Project Management]
        DATA[Import / Export]
    end

    subgraph CORE["CORE SYSTEM"]
        STORE[store.js]
        PLATES[plates.js]
        STORAGE[(localStorage)]
    end

    USER --> HOME
    USER --> DASH

    HOME --> SEARCH
    HOME --> LEDGER
    HOME --> GRID

    DASH --> CRUD
    DASH --> DATA

    SEARCH --> STORE
    LEDGER --> STORE
    GRID --> PLATES
    CRUD --> STORE

    STORE <--> STORAGE
```

### Core Modules

| Module | Responsibility |
|:---|:---|
| `store.js` | Default data, validation, and persistence |
| `site.js` | Public website interactions |
| `admin.js` | Admin dashboard and CRUD operations |
| `plates.js` | SVG illustration generation |
| `tokens.css` | Shared design system |
| `site.css` | Public website styling |
| `admin.css` | Admin dashboard styling |

---

## ◈ 05 — Project Structure

```text
HubSmart/
│
├── index.html
├── hubsmart.html
├── vercel.json
│
├── admin/
│   └── index.html
│
├── assets/
│   │
│   ├── css/
│   │   ├── tokens.css
│   │   ├── site.css
│   │   └── admin.css
│   │
│   ├── js/
│   │   ├── store.js
│   │   ├── plates.js
│   │   ├── site.js
│   │   └── admin.js
│   │
│   └── fonts/
│       ├── instrument-serif.woff2
│       ├── geist.woff2
│       └── geist-mono.woff2
│
├── docs/
│
└── LICENSE
```

---

## ◈ 06 — Quick Start

### Requirements

- Git
- Python 3 or Node.js
- A modern web browser

### 1. Clone the Repository

```bash
git clone <your-repo-url> hubsmart
```

### 2. Enter the Project Directory

```bash
cd hubsmart
```

### 3. Start a Local Server

**Using Python:**

```bash
python3 -m http.server 8000
```

**Using Node.js:**

```bash
npx serve
```

### 4. Open HubSmart

| Application | URL |
|:---|:---|
| Public Website | http://localhost:8000 |
| Admin Dashboard | http://localhost:8000/admin/ |

No installation, compilation, or build process is required.

<details>
<summary><strong>⌄ Troubleshooting</strong></summary>

**Admin page not opening?**

Try accessing `/admin/` instead of `/admin`.

**Changes are not appearing?**

Clear browser cache and reload the website.

**Projects are not updating?**

Check browser localStorage and the JavaScript console.

**Website is not loading?**

Make sure the local server is running and the project structure is correct.

</details>

---

## ◈ 07 — Deployment

HubSmart is a static website and can be deployed using any compatible static hosting provider.

### Recommended: Vercel

| Configuration | Value |
|:---|:---|
| Framework Preset | Other |
| Build Command | None |
| Install Command | None |
| Output Directory | `.` |
| Configuration | `vercel.json` |

### Deployment Steps

1. Push the project repository to GitHub.
2. Open [Vercel](https://vercel.com/).
3. Import your GitHub repository.
4. Select the **Other** framework preset.
5. Leave the build command empty.
6. Configure the output directory as required.
7. Deploy your website.

### Deployment Workflow

```mermaid
flowchart LR
    A[Local Project]
    B[GitHub Repository]
    C[Vercel Import]
    D[Static Deployment]
    E[Live HubSmart]

    A --> B --> C --> D --> E
```

### Supported Hosting Platforms

| Platform | Support |
|:---|:---|
| Vercel | ✓ |
| Netlify | ✓ |
| GitHub Pages | ✓ |
| Cloudflare Pages | ✓ |
| Other Static Hosts | ✓ |

**Note:** Clean URLs and admin routing depend on the hosting provider. On platforms without rewrite support, use `/admin/` directly.

---

## ◈ 08 — Admin Dashboard

**Dashboard route:** `/admin/`

HubSmart includes a browser-based dashboard for managing the project directory.

### Dashboard Modules

| Section | Capabilities |
|:---|:---|
| Overview | Project totals, featured count, category distribution |
| Projects | Search, filter, create, edit, delete |
| Organization | Reorder projects and toggle featured status |
| Data | Import and export JSON |
| Code Export | Copy project data as JavaScript |
| Reset | Restore default project data |

### Project Management

Administrators can:

- Create new projects.
- Edit project information.
- Update project URLs.
- Change project categories.
- Modify descriptions.
- Toggle featured projects.
- Reorder project entries.
- Delete projects.
- Export and import project data.

### Security Disclaimer

> [!WARNING]
> HubSmart is a static application without server-side authentication.

The administrator email gate is a client-side convenience, **not real security**.

- Admin modifications are stored in browser `localStorage`.
- Different browsers do not automatically share changes.
- Changes are not automatically published to other visitors.
- Sensitive information should never be stored in this dashboard.

---

## ◈ 09 — Publishing Changes

Admin changes are stored locally in the browser.

To publish changes globally:

1. Open `/admin/`.
2. Navigate to the **Data** section.
3. Select **Copy as Code**.
4. Copy the generated JavaScript project data.
5. Replace the default project data in `assets/js/store.js`.
6. Commit and push the changes to GitHub.
7. Redeploy your website.

### Publishing Workflow

```mermaid
flowchart TD
    A[Admin Dashboard]
    B[Edit Projects]
    C[Save Locally]
    D[Copy as Code]
    E[Update store.js]
    F[Push to GitHub]
    G[Redeploy]

    A --> B --> C --> D --> E --> F --> G
```

After deployment, all visitors will receive the updated default project list.

---

## ◈ 10 — Customization

HubSmart can be customized directly through its source files.

| Customization | File |
|:---|:---|
| Administrator email | `assets/js/admin.js` |
| Colors and typography | `assets/css/tokens.css` |
| Global spacing | `assets/css/tokens.css` |
| Public layout | `assets/css/site.css` |
| Admin styling | `assets/css/admin.css` |
| Default project list | `assets/js/store.js` |
| Project illustrations | `assets/js/plates.js` |
| Search functionality | `assets/js/site.js` |
| Admin functionality | `assets/js/admin.js` |

### Adding Projects

Edit the default project data in:

`assets/js/store.js`

Follow the existing project object structure when adding new entries.

### Changing the Administrator Email

Edit the `ADMIN_EMAIL` constant in:

`assets/js/admin.js`

Remember that changing this email does not add real authentication security.

---

## ◈ 11 — Keyboard Shortcuts

| Shortcut | Action |
|:---|:---|
| `Ctrl + K` | Open search palette |
| `⌘ + K` | Open search palette on macOS |
| `/` | Focus directory filter |
| `↑` | Previous search result |
| `↓` | Next search result |
| `Enter` | Open selected project |
| `Esc` | Clear filter or close dialogs |

---

## ◈ 12 — Performance & Accessibility

HubSmart is designed to provide a lightweight and accessible browsing experience.

| Area | Implementation |
|:---|:---|
| Dependencies | Zero runtime dependencies |
| Rendering | Native browser technologies |
| Fonts | Self-hosted fonts |
| Graphics | SVG illustrations |
| Responsiveness | Desktop, tablet, and mobile |
| Accessibility | Keyboard navigation |
| Motion | Reduced-motion support |
| Hosting | Static deployment |

---

## ◈ 13 — Contributing

Contributions, suggestions, and improvements are welcome.

### How to Contribute

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the application locally.
5. Commit your changes.
6. Open a pull request.

```bash
git checkout -b feature/your-feature
git add .
git commit -m "Add: your feature"
git push origin feature/your-feature
```

### Contribution Guidelines

- Keep the application lightweight.
- Avoid unnecessary dependencies.
- Maintain the existing design language.
- Test responsive layouts.
- Preserve accessibility.
- Document meaningful changes.

---

## ◈ 14 — License

HubSmart is licensed under the **MIT License**.

Copyright © 2026 Aquin Anil.

You are free to:

- Use the software.
- Copy and modify the source code.
- Distribute original or modified versions.
- Use it for personal or commercial projects.
- Include it in other software projects.

The original copyright notice and license must be included in copies or substantial portions of the software.

See the [`LICENSE`](LICENSE) file for the complete license terms.

---

## ◈ 15 — Credits

**Designed and developed by [Aquin Anil](https://v0-aquin.vercel.app/).**

### Typefaces

- [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)
- [Geist](https://vercel.com/font)

Fonts are distributed under their respective licenses.

---

<div align="center">

# ✦ HUBSMART

### ONE DIRECTORY. ALL PROJECTS. ONE PLACE.

**Built with precision. Designed for simplicity.**

[Portfolio](https://v0-aquin.vercel.app/) · [MIT License](LICENSE)

**© 2026 Aquin Anil**

</div>


---

---

## ◈ Android apps

Add apps in `/admin/` → **Android apps → New app**. Like projects, they save in your browser. To publish: **Data → Copy as code**, paste over `DEFAULTS` and `APP_DEFAULTS` in `assets/js/store.js`, push, redeploy. No server, no token. Sign-in is the admin Gmail only.

## ◈ Animations

`assets/css/fx.css` + `assets/js/fx.js`: scroll progress bar, intro curtain, hero cursor glow, count-up numbers, staggered reveals, spotlight + 3D tilt cards, magnetic buttons, parallax numerals, click sparks, footer letter rise. All honour `prefers-reduced-motion`; pointer effects only on mouse devices. Delete the two `fx` includes in `index.html` to turn all off.
