# מערכת לניהול סטאג' ופרויקטי גמר עם התעשייה — Layout (צוות B6)

Initial screens for Homework 1 in Advanced Internet Technologies (61776).
Pure JavaScript (ES modules) + Tailwind CSS, with fake data only. No server yet.

## Run

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Screens

| # | Screen | Route |
|---|--------|-------|
| – | Login: Braude staff or employer (added after the interview) | `#/login` |
| 1 | Coordinator dashboard, incl. inviting a new employer and exporting companies that host tours | `#/dashboard` |
| 2 | Offers: search, filter, approve | `#/offers` |
| 3 | New offer (employer) with suggested departments | `#/new-offer` |
| 4 | Refer an offer to another department | `#/refer/:offerId` |
| 5 | Referrals: incoming and sent, with status | `#/referrals/incoming`, `#/referrals/sent` |
| – | Employer home: our offers, involvement (tours, job fairs), college events (added after the interview) | `#/employer` |

## Folder structure

```
src/
  main.js                 entry point
  router.js               hash router: route -> screen
  style.css               Tailwind + theme colors
  data/fakeData.js        fake data (no identifying student data)
  services/dataService.js the ONLY module that reads data; later replaced by API calls
  shared/components/      reusable UI (cards, badges, buttons, app shell)
  features/
    auth/                 login screen
    employer/             employer home
    dashboard/            screen 1
    offers/               screens 2, 3
    referrals/            screens 4, 5
```

Rules: a feature folder never imports from another feature folder; screens get data only
through `services/`; shared UI lives in `shared/components/`.
