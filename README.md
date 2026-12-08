# 🍹 Cocktail Finder

A minimal front-end web app that fetches cocktails from [TheCocktailDB API](https://www.thecocktaildb.com/api.php), lets you search them, and add up to 7 drinks to a group. Built with **only Bootstrap 5 and vanilla JavaScript (ES6 modules)**, no frameworks and no backend.

**Live demo:** https://YOUR-USERNAME.github.io/cocktail-finder/

## Features

- Shows up to 20 drinks by default when the page loads
- Search bar with a Search button (Enter key works too), shows "Not found" when nothing matches
- Drink card with name, category, a short instruction preview (15 characters), and **Add to group** / **Details** buttons
- Two-column layout: drink cards on the left, the group table (SL, image, name) with a total count on the right
- Maximum of 7 drinks per group, an alert appears if you try to add more
- A drink already in the group shows **Already selected** and can't be added twice
- Details modal with image, category, type, glass, ingredients and full instructions

## Tech stack

- HTML5, CSS3
- Bootstrap 5 (CDN)
- JavaScript (ES6 modules, `fetch`, `async/await`, DOM manipulation)

## Project structure

```
cocktail-finder/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── config.js   # constants (API URL, limits)
    ├── api.js      # fetch calls to the API
    ├── group.js    # group data and add rules
    ├── ui.js       # DOM rendering (cards, group table, modal)
    └── main.js     # entry point, event listeners
```

## Run locally

ES modules don't work when opening `index.html` by double-click. Use a local server:

- **VS Code:** install the Live Server extension, then right-click `index.html` → *Open with Live Server*
- **Terminal:** run `python -m http.server` in the project folder and open `http://localhost:8000`

## API

Data comes from TheCocktailDB (free test key `1`):
- `search.php?s=<name>` to search by name
- `search.php?f=<letter>` to list by first letter (used for the default drinks)
