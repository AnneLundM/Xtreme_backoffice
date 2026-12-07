# Xtreme Fitness – Backoffice (startprojekt)

Fag: **Serverside programmering**

Jeres startprojekt til backoffice-forløbet. **Al CSS'en er færdig**, og mappestrukturen er lavet.
Alle `.jsx`-filer er tomme. Der står kun en kommentar i hver fil om, hvad I skal bygge.
Hvordan I løser det, bestemmer I selv. Byg det, som I plejer.

**Design (Figma):** [XtremeFitness – Backoffice (undervisning)](https://www.figma.com/design/SabpLbNUvu9w1u9CAGC4SD/XtremeFitness-%E2%80%93-Backoffice--undervisning-?node-id=0-1)
Se siderne "Læs mig / stilguide", "Backoffice – Desktop" og "Komponenter".

**API:** Xtreme Fitness-serveren på `http://localhost:3042`. Test den i Postman med samlingen i API-mappen
(`[mcd]/postman/postman_collection.json`), før I koder mod den.

**Opgaver:** Alle opgaver fra start til slut står i [OPGAVER.md](OPGAVER.md). Sæt `[x]`, når en opgave er løst, og commit.

## Kom i gang

1. **Klon jeres eget repository** (linket får I af underviseren):
   ```bash
   git clone <linket til jeres repo>
   cd <mappenavnet>
   npm install
   npm run dev
   ```
2. **Tilføj jeres underviser som collaborator** på GitHub: **Settings** → **Collaborators** →
   **Add people** → skriv `AnneLundM` → **Add**.
3. Åbn adressen, som Vite skriver i terminalen (typisk http://localhost:5173).
   Står der "Xtreme Fitness backoffice" med store bogstaver i Teko-skrift? Så virker det.
4. Start API'et (`mcd_web_xtremefitness_server`) i et andet terminalvindue.
5. **Commit og push ofte**, fx hver gang noget virker:
   ```bash
   git add .
   git commit -m "Sidebar med NavLink"
   git push
   ```

Pakkerne (react-router-dom, react-hook-form, yup, react-toastify, react-icons, react-spinners)
er allerede med i `package.json`, så `npm install` henter dem alle.

## Mappestruktur

```
src/
├── main.jsx                 indgangen til appen
├── Routes.jsx               jeres ruter
├── settings.jsx             serverPath (API-adressen) - udfyldt
├── api/apiFetch.jsx         plads til jeres kald til API'et
├── context/                 AuthContext, AuthProvider, useAuthContext (login)
├── hooks/                   plads til jeres egne custom hooks
├── helpers/formatDate.jsx
├── components/              genbrugelige dele fra Figma ("Komponenter"-siden)
│   ├── layouts/             BackofficeLayout (Sidebar + Topbar + siden)
│   ├── navigation/          Sidebar, Topbar
│   ├── forms/               FormField, Input, Textarea, Select, ImageInput
│   ├── icon/                icons.js (alle ikoner samlet) + Icon (ikon i farvet cirkel)
│   └── alert, badge, button, confirmModal, emptyState,
│       loading, modal, pageHeader, searchField
├── pages/                   én mappe pr. side
│   ├── login/, overview/, blogs/, reviews/, messages/, users/
│   ├── ProtectedRoute.jsx, 404.jsx
│   └── listPage.module.css, formPage.module.css   (fælles for lister/formularer)
└── styles/                  GLOBAL CSS
    ├── main.css             samler de globale filer
    ├── base/variables.css   farver, afstande, fonte fra Figma: var(--color-primary)
    ├── base/base.css        nulstilling og skrifttyper
    ├── table.css            fælles tabel til alle lister
    └── toast.css            react-toastify tilpasset designet
```

I må gerne tilføje filer og mapper, hvis I får brug for det.
Kommentaren i hver komponent fortæller også, **hvilke klasser der findes** i dens CSS module.

## Regler for styling

- **Ingen inline styles** (`style={{ ... }}`) og **ingen Tailwind**.
- **Én CSS module pr. komponent**, i samme mappe som komponenten.
- **Klassenavne på engelsk og i camelCase** (`.navItem`, `.fullWidth`). Tekst på skærmen er på dansk.
- **Brug variablerne** fra `variables.css` (`var(--color-primary)`), ikke hex-koder.
- Mangler I en klasse? Så tilføj den i komponentens `.module.css`, ikke i de globale filer.

## CSS modules – kort forklaret

I har tidligere skrevet Tailwind-klasser direkte i JSX. Med CSS modules skriver man almindelig CSS
i en separat fil, og React importerer den som et objekt:

```jsx
import styles from "./sidebar.module.css";

const Sidebar = () => {
  return <aside className={styles.sidebar}>...</aside>;
};
```

Vite giver hver klasse et unikt navn (fx `_sidebar_x7f2a`). Derfor kan to komponenter godt have
en klasse, der hedder `.title`, uden at de ødelægger hinanden.
**Filnavnet skal slutte på `.module.css`**, ellers bliver CSS'en global.

**To klasser på én gang** (grundklasse + variant):

```jsx
<span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
```

**Klasse ud fra state** (fx det aktive menupunkt):

```jsx
<NavLink className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}>
```

**Globale klasser** fra `styles/` skrives som almindelig tekst, fx `<div className="table-card">`.
De globale klasser er:
- `muted`: grå tekst (fx undertekster og datoer)
- `visually-hidden`: tekst, der kun læses op af skærmlæsere
- `table-card`, `table`, `thumb`, `title`, `actions`, `clamp`: tabellen på listesiderne (`table.css`)

Nogle modules styler også elementer **inde i** en klasse, fx `.header h1`.
Så får `<h1>` inde i `<header className={styles.header}>` automatisk den rigtige størrelse.

### Fejlsøgning

- Klassen virker ikke? Tjek, at I har skrevet `styles.navItem` og ikke `"navItem"`.
- `styles.nav-item` virker ikke i JavaScript. Brug camelCase (`styles.navItem`).
- Står der `undefined` i klassen i DevTools, findes klassenavnet ikke i module-filen.
