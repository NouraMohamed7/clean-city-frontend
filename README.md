# CleanCity Frontend

React front end for CleanCity, a waste reporting platform (graduation project, work in progress).

**Status:** the landing page is done. The Map, Reports and Companies pages are placeholders and are not connected to the backend API yet. The numbers on the home page (reports, activity, leaders) are sample data.

## What is built

- Responsive landing page: hero, impact stats, how it works, recent activity cards, community leaders
- Navbar and footer, routing between pages
- i18n setup (English and Arabic files)

## Planned

- Reports page connected to the API
- Map of reported locations
- Companies page
- Login and register

## Tech stack

React 19, Vite, React Router, Bootstrap 5, Font Awesome, i18next

## Run locally

```bash
git clone https://github.com/NouraMohamed7/clean-city-frontend.git
cd clean-city-frontend
cp .env.example .env
npm install
npm run dev
```

Needs Node 20 or newer. `npm run build` makes a production build.

## Structure

```
src/
  Components/   Home, Navbar, Footer, Map, Reports, Companies
  mainLayout/   shared layout (navbar + page + footer)
  locales/      en.json, ar.json
  services/     API helpers
```

## Author

Noura Mohamed. GitHub: [NouraMohamed7](https://github.com/NouraMohamed7)

## Credits

Soha worked on this project with Noura.
