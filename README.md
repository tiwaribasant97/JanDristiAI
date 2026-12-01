# NivaranX — Grievance Intelligence Dashboard

### AI-Assisted Repeat Complaint Prevention & Regional Grievance Analytics

## 1. Overview

NivaranX is a grievance intelligence dashboard designed to help public service departments monitor complaints, identify possible repeat grievances, and analyze complaint patterns across regions.

The project focuses on improving grievance handling by making complaint information easier to organize, review, and analyze.

## 2. Problem Statement

Government grievance systems may receive repeated complaints about the same issue. If these complaints are handled independently, officers may miss recurring problems and fail to identify their underlying causes.

NivaranX aims to support grievance monitoring through regional filtering, complaint tracking, and repeat-complaint detection.

## 3. Key Features

- **Regional Dashboard:** Filter complaint records by district or region.
- **Complaint Management:** Register, edit, search, and track complaint status.
- **Repeat Complaint Check:** Detects complaints with the same normalized subject, department, and region.
- **Region-wise Sharing:** Generate a report containing records from the selected region.
- **Region-scoped Export:** Export data based on the selected region.
- **Dashboard Analytics:** View complaint summaries and regional trends.
- **Local Data Persistence:** Dashboard records are saved in browser local storage.

## 4. Repeat Complaint Prevention

When a complaint is registered or edited, NivaranX checks whether another complaint already exists with the same normalized subject, department, and region.

If a match is found, the dashboard displays the matching complaint ID and prevents saving the duplicate.

**Current limitation:** This is normalized text matching, not AI semantic similarity. Complaints written using different wording may not be detected.

## 5. Technology Used

- HTML
- CSS
- JavaScript
- Browser Local Storage
- Node.js built-in test runner

The dashboard is implemented as a single-page HTML application.

## 6. Project Structure

```text
nivaranx-testpkg/
├── index.html
├── package.json
├── README.md
├── TEST-REPORT.txt
├── TEST-REPORT-RUN.txt
└── tests/
    └── dashboard.test.js
```

## 7. How to Run

### Run the Dashboard

1. Open `index.html` in a modern web browser.
2. Use the dashboard to register and manage complaint records.
3. Select a region to view region-specific information.

### Run Automated Tests

Requirements: Node.js 18 or newer.

From the project directory, run:

```bash
npm test
```

To check the test file syntax:

```bash
npm run check
```

No additional npm dependencies are required for the tests.

## 8. Testing

The project includes 8 automated smoke/regression tests.

Latest reported test result:

- Tests: 8
- Passed: 8
- Failed: 0

The tests check JavaScript parsing, region filtering, region-scoped export, privacy fields in region reports, and repeat-complaint matching.

See `TEST-REPORT.txt` for the test summary.

These are automated regression tests, not full browser end-to-end tests or security penetration tests.

## 9. Deployment

The dashboard can be deployed as a static website using Netlify.

1. Ensure the main HTML file is named `index.html`.
2. Upload the project folder or deploy the static site.
3. Open the deployed URL and verify the dashboard features.

## 10. Limitations

This project is currently a browser-based prototype.

- Data is stored in browser local storage and is not synchronized between users.
- There is no live CM Helpline or government database integration.
- Officer authentication is not implemented.
- Region permissions are not enforced by a secure backend.
- Region reports are static snapshots.
- Repeat complaint detection currently uses normalized text matching.

Do not use real citizen personal data in this prototype until secure backend storage, authentication, and access control are implemented.

## 11. Future Scope

- AI-based semantic similarity for complaints with different wording.
- Root-cause analysis and recurring issue identification.
- Secure backend and shared database.
- Officer login and role-based access control.
- Server-side region-level data permissions.
- Integration with official grievance systems.
- Full browser-based end-to-end and security testing.

## 12. Project Goal

NivaranX aims to move grievance management from isolated complaint tracking toward regional grievance intelligence, helping departments identify repeated issues and prioritize systematic resolution.
