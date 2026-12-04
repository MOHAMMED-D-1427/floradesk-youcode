# Flora Desk

A web app for managing plants and monitoring weather forecast to take care with plants.

🔗 **Try it here:** [Live demo](https://mohammed-d-1427.github.io/floradesk-youcode)
🖼️ **Screenshot:** ![A screen shot of the website](assets/Screenshot.png)

## About

This project was a project of a Sprint from YouCode school, and it was interesting.

## Features

- Plants cards with their info and actions
- Search plants by plant name/plant scientificName
- Search cities by name
- Show weather forecast
- Filters by category
- Sort by price desc/asc, quantity desc/asc, A-Z, Z-A
- Responsive UI built with Tailwind CSS

### Prerequisites
- Node.js (v18 or later)

### Installation

```bash
git clone https://github.com/MOHAMMED-D-1427/floradesk-youcode.git
cd REPO-NAME
npm install
npm run build
npx @tailwindcss/cli -i ./css/style.css -o ./css/output.css --watch
```

Then open `index.html` in your browser (or use a local server such as the VS Code Live Server extension).

## Project Structure

```
├── .github/workflows/   # Deployment workflow (deploy.yml)
├── assets/              # Icons and images
├── css/                 # style.css (input) and output.css (Tailwind build)
├── data/                # plants.json
├── js/
│   ├── app.js           # App entry point
│   ├── filter.js        # Filtering logic
│   ├── search.js        # Search logic
│   ├── sort.js          # Sort logic
│   ├── delete.js        # Delete logic
│   ├── update.js        # Update logic
│   ├── validation.js    # Validation logic
│   └── ui.js            # UI rendering
|   └── api.js           # Data fetching
├── services/
│   └── meteo.js         # Fetch weather data
├── index.html
├── package.json
└── README.md
```

## Git Workflow

- `main`: stable version
- `develop`: integration branch
- `features/*`: one branch per feature
- Commits follow: `feat:`, `perf:`,`fix:`, `style:`, `docs:`


## Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

## Author

**Mohammed Darkaoui**
GitHub: [@MOHAMMED-D-1427](https://github.com/MOHAMMED-D-1427)


