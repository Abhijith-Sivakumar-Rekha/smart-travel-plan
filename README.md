# Smart Travel Planner — Set B

A responsive travel-planning website created for the **Web Technologies Practical Examination 2026/2027**. The project uses HTML5, CSS3 and vanilla JavaScript and implements all 30 tasks in Set B.

## Features

- Home dashboard, student profile, task index and project information pages.
- 30 interactive exercises with input controls and result areas.
- String manipulation, arrays and array methods, functions and calculations.
- Popup input and validation exercises.
- Travel booking form, validation, results table and reset function.
- Traveller object, destination object cards, live departure countdown and hover effects.
- Responsive layout for desktop, tablet and mobile.

## Project structure

```text
smart-travel-planner/
├── index.html
├── profile.html
├── tasks.html
├── about.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── string.js
│   ├── arrays.js
│   ├── functions.js
│   ├── validation.js
│   ├── forms.js
│   └── objects.js
└── README.md
```

## How to run

1. Download or clone this repository.
2. Open the `smart-travel-planner` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.
4. Select **Tasks** in the navigation or click **Open travel planner**.
5. Use the numbered task buttons to jump to each exercise.
6. Enter values and click the relevant button to see the result.

No package installation or build step is required.

## Before submission

1. Open `profile.html` and replace the student, university and study programme placeholders with your own details.
2. Test all 30 tasks in your browser.
3. Capture screenshots of each task showing its input and result. For Tasks 24–26, include the booking form, populated table and reset result.
4. Push the complete project folder to your GitHub repository.
5. Enable GitHub Pages from **Settings → Pages**, select the main branch and root folder, then save.

## Task coverage

| Tasks | Topic |
|---|---|
| 1–6 | String manipulation |
| 7–14 | Arrays and array methods |
| 15–19 | Functions and calculations |
| 20–23 | Input and validation |
| 24–26 | Forms and data handling |
| 27–30 | Objects, time and events |

## Notes

- Currency conversion in Task 11 uses the multiplier entered by the user; it is not a live exchange-rate service.
- Booking records are held in browser memory and are cleared when the page is refreshed. This is a front-end practical project, not a connected booking database.
- Destination photographs are loaded from Unsplash and therefore require an internet connection. The core tasks work without the photographs.


## Updated website theme

The whole website now uses a coordinated dark emerald theme across Home, Profile, Tasks and About. The Profile page includes an introduction, education timeline, skill cards, project cards, interests and contact section.

### Personalise the profile

- Edit `profile.html` and replace `YOUR FULL NAME`, `YOUR UNIVERSITY` and `YOUR PROGRAMME`.
- Put your own portrait at `images/profile.jpg` (JPG format).
- Replace the example GitHub and LinkedIn links with your own profile URLs.
- The skill bar widths are illustrative; adjust them to reflect your actual experience.
