# GroundTasks — Project Specification (v1)

## 1. Overview
**GroundTasks** is a personal mobile app for a ground handling agent who drives the baggage vehicle. It tracks the flights (departures and arrivals) the agent is assigned during each work day.

- **Departure:** bags are moved from the BHS area to the aircraft.
- **Arrival:** bags are moved from the aircraft to the arrival belts.

Today these tasks aren't tracked at all. The app's goal is to **add and update tasks quickly**, by **voice**, **quick text fields** and **one-tap time buttons**, and to produce a **daily PDF report**.

## 2. Users and context
- One user (the owner). Personal project.
- Runs on the owner's **iPhone**, used on the apron during the shift.
- Assignments are given **verbally by the shift supervisor**.
- Volume: about **10–15 tasks per day**.
- Internet is available at work.
- The app interface and the report are in **English**.

## 3. Data model

### Departure
| Field | Notes |
|---|---|
| Date | Date of assignment |
| Flight number | Spelled out letter by letter, e.g. "A Z 1 2 3 4" |
| Destination | IATA 3-letter code |
| ETD | HH:MM |
| Stand | 3-digit number, 100–999 |
| Bags | Number from the bingo sheet |
| Assigned | Time, by button tap |
| En Route | Time, by button tap |
| On stand | Time, by button tap |
| Load start | Time, by button tap |
| Load complete | Time, by button tap |
| Task complete | Time, by button tap (usually when the empty trolley is back at the origin belt) |
| Remarks | Free text |

### Arrival
| Field | Notes |
|---|---|
| Date | Date of assignment |
| Flight number | Can be empty at first; filled in later |
| Origin | IATA 3-letter code |
| ETA | HH:MM |
| Stand | 3-digit number, 100–999 |
| Bags | Rough estimate |
| Assigned | Time, by button tap |
| On stand | Time, by button tap. This also counts as "taken" for arrivals |
| Unload start | Time, by button tap |
| Unload complete | Time, by button tap |
| On belt | Time, by button tap |
| Task complete | Time, by button tap |
| Remarks | Free text |

### Common rules
- Each task gets an **automatic ID** for the day (for example DEP-1, ARR-1). This makes it possible to create a task before the flight number is known.
- **Status:** active, completed or cancelled.
- A **cancelled** task keeps all the data already entered and still appears in the report.
- A task belongs to the **date it was assigned**, even if it finishes after midnight.
- Times are **local time, HH:MM:SS, 24-hour**. Tasks saved before the seconds were added keep HH:MM times.
- Every field can be left empty and filled or edited later, except one per type, required to save the task: the **destination** for a departure and the **stand** for an arrival.

## 4. Features (v1)

### 4.1 Task creation
- **"+ Departure"** and **"+ Arrival"** buttons.
- **Voice input**, English only, with the phone's speech engine. One sentence can fill several fields. For example, "Departure A Z 1 2 3 4 to F C O, ETD 10 30, stand 205" fills every field it recognizes. Fields not mentioned stay empty.
- Flight numbers and IATA codes are spelled out letter by letter.
- **Confirmation step:** after dictation, the recognized values are filled into the fields. You review them, edit if needed, and tap **"Confirm"** to save.
- A dictated stand outside 100–999 is left empty and highlighted during the confirmation step, so it can be corrected.
- **Manual text input (fallback):** next to the voice button there are quick fields for:
  - **Flight number**
  - **Origin / Destination** (IATA code; the label follows the task type)
  - **Stand** (numeric keypad, whole numbers from 100 to 999 only)

  Text is converted to uppercase automatically, and the IATA field is limited to 3 letters. Voice and text fill the same fields and can be mixed.

### 4.2 Step tracking
- **Departure flow:** Assigned → En Route → On stand → Load start → Load complete → Task complete
- **Arrival flow:** Assigned → On stand → Unload start → Unload complete → On belt → Task complete
- Each step is **one big button that records the current time**.
- The app guides you through the steps in order, showing the next one.
- You can **skip** a missed step and fill it in later.
- Any recorded time can be **edited manually**.
- An **"Undo"** is available for a few seconds after each time-button tap.

### 4.3 Running two tasks at once
- Up to **two tasks can be active** at the same time.
- You switch between them manually.
- Marking **"Task complete"** frees you to activate another task.

### 4.4 Task management
- On the main screen, a task created by mistake or withdrawn by the supervisor is **cancelled**. Its data is kept.
- A separate **"Completed Tasks" screen** lists the completed and cancelled tasks that haven't been archived in a report yet. From there a task can be **edited** or **deleted permanently**, after a confirmation.

### 4.5 Daily report
- Made on the **"Export" screen**: pick a date at the top, and that day's tasks are listed below it, read-only, so they can be checked first.
- Generated with the **Export** button at the end of the list (left half). It's disabled when the day has no tasks or still has active ones.
- One **PDF per calendar day**. It isn't tied to a shift; each day is treated separately.
- Contents:
  - a header with the date and totals (number of departures and arrivals)
  - a departures table and an arrivals table with all fields except the flight number
  - each task's **total time** (Assigned → Task complete)
  - remarks
  - cancelled tasks, marked as cancelled
- File name: `GroundTasks_YYYY-MM-DD.pdf`.
- Saved to the iPhone's Files app through the share sheet. It can be regenerated as many times as needed.
- A **"Clear"** button beside Export (right half) deletes that day's tasks, after a confirmation. Like Export, it's disabled when the day has no tasks or still has active ones; saving the report first isn't required.
- **Pending reports:** if a past day still has tasks that weren't reported and cleared, the app shows a notification asking you to generate that day's report.

## 5. UI / UX
- **Dark mode only**, high contrast, large tap targets for outdoor use.
- **Main screen** (provisional):
  - a notification for any past day with a pending report
  - "+ Departure" and "+ Arrival" buttons
  - microphone button with the quick text fields beside it (flight number, origin/destination, stand)
  - active tasks (up to two) on top, each with a large "next step" button
  - the day's completed and cancelled tasks below
- **"Completed Tasks" screen:** completed and cancelled tasks not yet archived in a report; edit and permanently delete them.
- **"Export" screen:** generate the daily report.
- A detailed UI prototype will be provided later in development.

## 6. Technical architecture

| Area | Choice |
|---|---|
| App type | **PWA** (installed with Safari's "Add to Home Screen") |
| Frontend | **Vue 3 + Vite**, JavaScript |
| UI | **Nuxt UI** (Vue mode) + **Tailwind CSS** |
| State management | **Pinia**, the in-memory app state. Actions write to IndexedDB through the `db/` layer |
| Storage | On the phone only: **IndexedDB** (through Dexie.js) |
| Backend | None in v1 |
| Authentication | None in v1 |
| Voice | Browser speech recognition (Web Speech API in Safari) + a parser that turns the sentence into fields |
| PDF | **jsPDF + jspdf-autotable** |
| Source control | **Git**, pushed to **GitHub** |
| Hosting | Free static hosting with HTTPS (needed for microphone access). Proposed: **GitHub Pages** |
| Cost | €0 |

**Design rule:** voice input and file saving sit behind small adapter modules, so the app can later be wrapped with **Capacitor** (native speech engine, direct file saving) without a rewrite.

**Main technical risk:** speech recognition in home-screen PWA mode on iOS can be unreliable. It will be **tested on the real iPhone early in development**. The quick text fields cover the gap. If voice still isn't good enough, the fallback is Capacitor, which needs a Mac or a cloud build service and possibly the Apple Developer Program ($99/year).

## 7. Coding conventions

- **Standard Vue project structure.** Each kind of code lives in its conventional folder.
- **One file, one job.** Code is split by logic into many small, focused files. A single file never mixes unrelated actions. There's no limit on the number of files.
- **Planned structure:**

```
src/
├── assets/          # static assets (icons, images, global CSS)
├── components/      # reusable UI components, grouped by feature
│   ├── tasks/       #   e.g. TaskCard.vue, StepButton.vue, TaskForm.vue
│   ├── voice/       #   e.g. VoiceButton.vue, QuickInputFields.vue
│   └── report/      #   e.g. ReportButton.vue, PendingReportBanner.vue
├── composables/     # reusable logic (useVoiceInput, useUndo…)
├── stores/          # Pinia stores (one per domain)
│   ├── tasks.js       # all tasks of the current/pending days, create/update/cancel/delete
│   ├── activeTasks.js # up to two active tasks and switching between them
│   └── reports.js     # report generation state, pending-report detection
├── layouts/         # app shell shared by every view (MainLayout.vue: sidebar + RouterView)
├── views/           # screens (NewTaskView.vue, CompletedTasksView.vue, ExportView.vue, TaskDetailView.vue)
├── router/          # Vue Router setup
├── db/              # IndexedDB / Dexie schema and data access
├── services/        # non-UI logic: PDF generation, voice parsing
├── adapters/        # platform adapters: speech recognition, file saving (PWA now, Capacitor later)
├── utils/           # small pure helpers: time formatting, validation (IATA, stand 100–999), ID generation
├── constants/       # step flows for departures and arrivals, task statuses, field definitions
├── App.vue
└── main.js
```

- **Styling needs the owner's approval.** Use Nuxt UI components and their default look. No custom styling (colours, fonts, sizes, spacing, borders, animations, layout design) is added unless the owner asks for it or approves it first.
- **Page titles:** optional. A view that has a title uses the same one: `<h1 class="text-center text-2xl font-bold">`, the default style, centred.
- New folders can be added when needed, following the same conventions.
- **Layering:** IndexedDB (Dexie) is the permanent store. Pinia stores hold the in-memory app state and call the `db/` layer to read and write. Composables keep reusable UI logic that isn't global state.

## 8. Out of scope for v1 (possible future versions)
- Backend, cloud sync or backup (the owner knows Django + Postgres)
- Multiple devices or authentication
- Additional fields: aircraft registration or type, airline, vehicle number, bag breakdown
- Advanced statistics or additional durations
- CSV/Excel export
- A native app through Capacitor, if the PWA isn't good enough

## 9. Open items
- Confirm GitHub Pages as the hosting provider
- Detailed UI prototype (to come from the owner)
- Results of the speech test on iPhone, which decide whether to stay a PWA or move to Capacitor
- Mac availability, only relevant if we move to Capacitor
