AGRICONNECT
================================

A frontend-only agricultural planning dashboard built with HTML, CSS and vanilla JavaScript.

HOW TO RUN
----------
1. Extract the AgriConnect folder.
2. Open index.html in a modern browser.
3. For best results, use a local development server such as VS Code Live Server.
4. Weather lookup requires an internet connection because it uses Open-Meteo's public geocoding and forecast APIs.

FEATURES
--------
Existing features preserved:
- Dashboard and section navigation
- Farm profile, crop plan and task list (browser localStorage)
- Rule-based crop advisor (uses a numeric pH input; replace the default with a soil-test result)
- Fertilizer and irrigation calculators (mathematical estimates; inputs must be interpreted correctly)
- Open-Meteo current weather and 3-day forecast
- Searchable crop library with crop detail modal
- Mandi price comparison using clearly labelled fictional/demo values
- Farming guides

Additional frontend features:
- Redesigned dark dashboard theme with optional light-mode toggle
- Responsive layout and refreshed navigation/cards/forms
- Farm finance tracker for income and expenses, saved in localStorage
- Transaction history with CSV export (spreadsheet formula-like text is neutralized on export)
- Crop health education catalogue with search and crop filters
- Local crop photo preview (not AI disease diagnosis)
- Task-based notifications generated from pending dated workspace tasks

DATA & LIMITATIONS
------------------
- Workspace, finance entries and theme preference are stored in the current browser only.
- Clearing browser storage may remove saved records.
- This project has no backend, user authentication, cloud sync, payment processing or server database.
- Mandi values are fictional demonstration values, not live market rates.
- Crop health entries are educational reference information. Uploading an image only previews it; no disease detection is performed.
- Weather data is retrieved from Open-Meteo and needs internet access.
- Calculators and crop recommendations are simplified educational planning aids, not professional agronomic advice. Use soil-test results and local agricultural recommendations; the crop score is not a yield prediction or guarantee.
- The fertilizer calculator uses a nutrient rate and the percentage of that same nutrient in the fertilizer. The irrigation calculator estimates one irrigation event from a net water depth and application efficiency.
- Farm finance balance is recorded income minus recorded expenses; it is not a full accounting or profit calculation.

PROJECT FILES
-------------
index.html  Main page and application sections
style.css   Dark/light themes, responsive layout and component styling
script.js   Navigation, calculators, crop logic, weather, storage and interactions
README.txt  This guide

PROJECT CREATOR
---------------
Ritesh Dey
Project: AgriConnect

Contributions: project planning, interface design and development, JavaScript functionality, crop advisor and library, calculators, weather integration, workspace and task management, finance tracker, crop health learning centre, testing, debugging and documentation.
