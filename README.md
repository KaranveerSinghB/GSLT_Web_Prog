# Global Student Leadership Team (GSLT) Web Portal

A responsive, multi-page web portal built for Shepherd University's **Global Student Leadership Team (GSLT)** to showcase campus leadership, global festivals, and an interactive member dashboard.

**Live Site:** (https://karanveersinghb.github.io/GSLT_Web_Prog/)

## Pages & Features

- **Home (`index.html`)** — Hero banner, auto-rotating *Global Voices* leadership quote carousel, and Shepherd University campus spotlight.
- **About & Shepherd (`pages/about.html`)** — University heritage (est. 1871), GSLT mission (est. 1991), and applicant information.
- **Events & Festivals (`pages/events.html`)** — 9-slide *Global Festivals* carousel, campus volunteer events, *International Calendar*, and an embedded Google Calendar.
- **Updates (`pages/updates.html`)** — Weekly meeting reminders and campus volunteering updates.
- **Member Portal (`pages/members.html`)** — PIN-protected (`GSLT2026`) 4-tab dashboard featuring:
  - **Overview:** Pinned announcements and an interactive 3-presentation checklist.
  - **60-Hour Tracker:** Service log form, live progress bar, **Chart.js** doughnut chart, and CSV export.
  - **Volunteer Sign-Ups:** Live spot counters and one-click sign-up/cancel for Ram Closet and Ram Pantry shifts.
  - **Presentations & Ideas:** Presentation slot reservation and a named/anonymous member suggestion box.

## Project Structure

```text
GSLT_Web_Prog/
├── index.html          # Main landing page
├── css/
│   └── style.css       # Shared responsive theme (Shepherd Navy & Gold)
├── js/
│   ├── main.js         # Navigation drawer, live search, scroll animations, and carousels
│   ├── data.js         # Decoupled sample data for announcements, shifts, and logs
│   └── members.js      # PIN gate, localStorage persistence, Chart.js, and CSV export
├── pages/
│   ├── about.html      # About GSLT & Shepherd University
│   ├── events.html     # Global Festivals & International Calendar
│   ├── updates.html    # Organization announcements
│   └── members.html    # Member Portal (PIN: GSLT2026)
└── images/             # Local campus, portrait, and festival photography
