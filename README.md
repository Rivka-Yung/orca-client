# Orca Dashboard Client

This project is a React-based dashboard for managing and viewing sailing schedules and bookings. It supports multiple languages (Hebrew, English, Arabic) and displays a grid of boats and their scheduled sails, with detailed booking information for each sail.


- **DashboardGrid**: Displays a table/grid of boats (columns) and time slots (rows). Each cell shows the sail scheduled for that boat and time, or allows adding a new sail/booking.
- **SailItem**: Represents the details of a single sail, including bookings, participants, notes, and status (e.g., "Next", "At Sea", "Expired"). Allows adding bookings and viewing customer details.
- **LanguageSelector**: Lets users switch the app language and updates the UI direction (RTL/LTR) accordingly.
- **i18n**: Internationalization is handled with `react-i18next` and JSON translation files.



orca-client/
│
├── src/
│   ├── App.tsx
│   ├── i18n.ts
│   ├── index.tsx
│   ├── components/
│   │   ├── LanguageSelector.tsx
│   │   ├── SailItem.tsx
│   │   ├── SailItem.css
│   │   └── StyleProvider/
│   │       └── StyleProvider.tsx
│   ├── locales/
│   │   ├── ar.json
│   │   ├── en.json
│   │   └── he.json
│   ├── modules/
│   │   ├── features/
│   │   ├── pages/
│   │   │   └── DashboardGrid.tsx
│   │   └── styles/
│   │       └── DashboardGrid.css
│   ├── pages/
│   └── services/
│       └── dashboradService.json
│
├── index.html
├── package.json
├── tsconfig.json
├── webpack.config.js
├── .babelrc
├── .gitignore
└── README.md

Multi-Language Support (i18n) – Orca Client

Overview
This document outlines the translation structure and workflow for supporting multiple languages in the Orca Client application.

File Structure
All translation files are located in:
public/locales/<lang>/translation.json
Where <lang> is a language code such as en, he, or ar.

Translation File Format
Each translation file must be a valid JSON object with a consistent structure across all languages.

Structure:

json
Copy
Edit
{
"common": {
"save": "Save",
"cancel": "Cancel"
},
"forms": {
"submit": "Submit",
"reset": "Reset"
}
}
Section (e.g. "common"): groups related keys.

Key (e.g. "save"): a unique identifier for each text string.

Value (e.g. "Save"): the actual translated text.

Rules for Translation Management
Consistent Structure:
All language files must contain the exact same sections and keys.

Adding a Key:
When you add a new key, you must add it to every language file, even if the value is temporarily empty.

Flat Hierarchy Only:
Do not nest sections within sections. Structure must always be: section → key → value.

No HTML or Code:
Values must contain plain text only.

File Validation:
If a key is missing in one language, the app will fallback to the default language or display the raw key name.

Commit Required:
Every change to a translation file must be committed to version control.

Example Workflow
You need to add a new button labeled "Download".

Add the following key to all files under the same section:

json
Copy
Edit
"download": "Download"
For Hebrew:

json
Copy
Edit
"download": "הורד"
For Arabic:

json
Copy
Edit
"download": "تنزيل"
Verify the structure is identical in all files.

Commit your changes.

Suggested Tools
To avoid manual mistakes, you can optionally:

Use JSON schema validation

Create a script to compare keys across all languages

Let me know if you'd like help writing such a tool.