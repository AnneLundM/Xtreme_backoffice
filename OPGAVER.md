# Opgaver – Xtreme Fitness backoffice

Fag: **Serverside programmering**

Her er alle opgaverne fra start til slut. Tag dem i rækkefølge, de bygger videre på hinanden.

I bygger en klient til et API, men I skal også forstå serveren: Hvordan et request går fra route til database
og tilbage som et response med en statuskode. Derfor tester I API'et i Postman, læser serverkoden og
håndterer fejl ud fra statuskoderne.

## Sådan arbejder I

1. Lav opgaven, og test den i browseren.
2. Ret `- [ ]` til `- [x]` her i filen, både på opgaven og på commit-linjen under den.
3. **Commit og push efter HVER opgave**, så kan jeres underviser følge med:
   ```bash
   git add .
   git commit -m "Opgave 2.3: Sidebar med NavLink og aktivt menupunkt"
   git push
   ```

**Skriv en sigende commitbesked.** Den skal fortælle, *hvad* I har lavet, så man kan forstå det
uden at åbne koden. Start med opgavenummeret.

- God: `Opgave 3.4: Blogs henter data med en loader`
- God: `Opgave 5.6: ConfirmModal, før en blog bliver slettet`
- Dårlig: `fix`, `opdatering`, `virker nu`, `asdf`

Retter I noget fra en tidligere opgave, så skriv det: `Ret 2.3: Aktivt menupunkt blev ikke markeret`.

På GitHub vises filen som en tjekliste med flueben.

Hver `.jsx`-fil har en kommentar med flere detaljer og de CSS-klasser, I kan bruge.
Design: se Figma-linket i [README.md](README.md).

---

## 1. Opsætning

- [X] 1.1 Klon jeres repo, kør `npm install` og `npm run dev`. Siden viser "Xtreme Fitness backoffice".
- [X] 1.2 Tilføj jeres underviser som collaborator på jeres repo på GitHub: **Settings** → **Collaborators** → **Add people** → skriv `AnneLundM` → **Add**.
- [ ] 1.3 Start API'et på `http://localhost:3042`, og tjek at http://localhost:3042/blogs giver data i browseren.
- [ ] 1.4 Kig i `styles/base/variables.css`, og find farverne og fontene fra Figma.
- [ ] 1.5 Første commit og push.
- [ ] 1.6 Test API'et i Postman, før I koder mod det. Importér `[mcd]/postman/postman_collection.json` fra API-mappen.
  Prøv GET `/blogs`, GET `/blog/:id` (med et rigtigt og et forkert id) og POST `/auth/signin` (med rigtig og forkert adgangskode).
  Læg mærke til statuskoden (200, 400, 401, 404) og til `status`, `message` og `data` i svaret.

## 2. Skelettet: routing og layout

Byg udefra og ind: først adresserne, så rammen og til sidst det, der skal sidde i rammen.
Alt, I bygger, sætter I ind på sin rigtige plads med det samme, så I kan se det i browseren.
De små komponenter bygger I først, når en side skal bruge dem.

- [ ] 2.1 `Routes.jsx`: alle adresserne med tomme sider (bare en overskrift på hver). Erstat `<h1>` i `main.jsx` med jeres routing.
  Tjek, at fx `/backoffice/blogs` viser den rigtige overskrift.
  - [ ] Commit og push med en sigende besked
- [ ] 2.2 `BackofficeLayout`: rammen (CSS grid) med en tom plads til Sidebar, en tom plads til Topbar og siden i midten (`{children}`).
  Pak hver backoffice-side ind i layoutet i jeres ruter, fx `<BackofficeLayout><Blogs /></BackofficeLayout>`.
  Nu står hver side i midten af rammen. Login og 404 ligger uden for layoutet.
  - [ ] Commit og push med en sigende besked
- [ ] 2.3 `Sidebar` med logo og menupunkter (array + `map()`) og `NavLink`, aktivt punkt markeret. Saml menuens ikoner i `icons.js`.
  Sæt Sidebar ind på sin plads i layoutet.
  - [ ] Commit og push med en sigende besked
- [ ] 2.4 `Topbar` med brødkrumme ud fra adressen (`useLocation`). Sæt den ind øverst i layoutet.
  Brugerens navn og "Log ud" kommer i opgave 4.5.
  - [ ] Commit og push med en sigende besked
- [ ] 2.5 `Button` med primary og outline og `to`-proppen (knappen bliver et `<Link>`). Brug den med det samme på `404.jsx`:
  en knap tilbage til oversigten. Prøv en adresse, der ikke findes. De andre varianter tilføjer I, når en side skal bruge dem.
  - [ ] Commit og push med en sigende besked
- [ ] 2.6 `PageHeader` øverst på hver side med titel og undertekst. Sæt en "Opret ny"-knap (Button) i den, hvor Figma har en.
  Knappen må gerne pege på opret-siden, selvom den stadig er tom.
  - [ ] Commit og push med en sigende besked
- [ ] 2.7 Man kan klikke rundt mellem alle sider via menuen, og de tomme sider ligner Figma.
  - [ ] Commit og push med en sigende besked

## 3. Hent data med dataloaders

Først henter I data på Blogs-siden, som I plejer (`useEffect` + `fetch`). Derefter viser jeres underviser
dataloaders, og I bygger om. Så kan I selv mærke forskellen.

- [ ] 3.0 Læs serveren, før I henter data. Åbn i API-mappen:
  `lib/routes/blogs/blogs.route.js`, `lib/handlers/blogs/blogs.handler.js` og `lib/db/models/blog.model.mjs`.
  Skriv med jeres egne ord i en `NOTER.md`, hvad der sker fra request til response:
  route → handler → database (model) → response med statuskode. Hvilke felter har en blog, og hvilke er påkrævet?
  - [ ] Commit og push med en sigende besked
- [ ] 3.1 Hent blogs (GET `/blogs`), som I plejer, og vis dem i en tabel på Blogs-siden (`table.css`).
  Brug `serverPath` fra `settings.jsx` til adressen, og lav `formatDate` i `helpers/formatDate.jsx` til datoerne. Husk `response.ok`!
  - [ ] Commit og push med en sigende besked
- [ ] 3.2 Saml jeres fetch-kode ét sted i `api/apiFetch.jsx`, så den ikke skal skrives på hver side. Blogs-siden ser ud som før.
  - [ ] Commit og push med en sigende besked
- [ ] 3.3 Skift routeren til `createBrowserRouter` + `RouterProvider`, så I kan bruge loaders. Gør samtidig BackofficeLayout til en
  layout-route: Backoffice-siderne bliver `children` af layoutet, og `{children}` i layoutet bliver til `<Outlet />`.
  Nu skal I kun skrive layoutet ét sted. Alle sider virker og ser ud som før.
  - [ ] Commit og push med en sigende besked
- [ ] 3.4 Byg Blogs om: en `loader` henter blogs, og siden bruger `useLoaderData()`. Fjern `useEffect`. Hvad blev nemmere?
  - [ ] Commit og push med en sigende besked
- [ ] 3.5 `errorElement`: Vis en fejlside, hvis en loader fejler (prøv at stoppe API'et).
  - [ ] Commit og push med en sigende besked
- [ ] 3.6 Udtalelser (GET `/reviews`) i en tabel med en loader
  - [ ] Commit og push med en sigende besked
- [ ] 3.7 Brugere (GET `/users`) i en tabel med en loader. Byg `Badge`, og vis rollen som Badge i tabellen.
  - [ ] Commit og push med en sigende besked
- [ ] 3.8 Beskeder (GET `/messages`) med en loader og faner: Alle, Ulæste, Læste
  - [ ] Commit og push med en sigende besked
- [ ] 3.9 Detaljesider: Sæt en "Ret"-knap i hver række i tabellerne (Button med `to` og en ny variant, `small`).
  Ret-siderne for blog, udtalelse og bruger får en loader, der henter ét element ud fra id i adressen (`params`).
  Vis bare titlen/navnet i PageHeader indtil videre.
  - [ ] Commit og push med en sigende besked
- [ ] 3.10 Oversigt: én loader henter blogs, beskeder, udtalelser og brugere på én gang (`Promise.all`). Vis tallene og de nyeste beskeder og blogindlæg.
  - [ ] Commit og push med en sigende besked

## 4. Login og tokens

Indtil nu har API'et kørt med `USE_JWT=false`, så alt er åbent. I dette afsnit slår I token-tjekket til.
Formular-komponenterne bygger I, når den første formular skal bruge dem.

- [ ] 4.1 Login-siden: formular med e-mail og adgangskode (react-hook-form + yup). Byg `FormField` og `Input` nu, og brug dem i formularen.
  Send formularen tom, så I kan se valideringsfejlene. Selve login kommer i næste opgave.
  - [ ] Commit og push med en sigende besked
- [ ] 4.2 `AuthContext`, `AuthProvider` og `useAuthContext` (token + user i localStorage). Pak AuthProvider uden om routingen,
  og kald login fra formularen. Ved succes går man til `/backoffice`. Ved forkert login vises fejlbeskeden. Tjek localStorage i DevTools.
  - [ ] Commit og push med en sigende besked
- [ ] 4.3 Kun brugere med rollen admin kan logge ind.
  - [ ] Commit og push med en sigende besked
- [ ] 4.4 `ProtectedRoute`: Backoffice kræver login.
  - [ ] Commit og push med en sigende besked
- [ ] 4.5 Topbar viser brugerens navn, og "Log ud" virker.
  - [ ] Commit og push med en sigende besked
- [ ] 4.6 Slå token-tjekket til i API'et: Sæt `USE_JWT=true` i API'ets `.env.local`, og genstart API'et.
  Nu svarer GET `/messages` og GET `/users` med **401**. Tjek det i Postman og på jeres Beskeder- og Brugere-sider.
  - [ ] Commit og push med en sigende besked
- [ ] 4.7 `apiFetch` sender token med til API'et (`Authorization: Bearer ...`). Nu virker Beskeder og Brugere igen.
  - [ ] Commit og push med en sigende besked
- [ ] 4.8 Opret blog (POST) på opret-siden, som "Opret ny"-knappen fører til: `BlogForm` med validering og billede (FormData, `image`).
  Byg `Textarea` og `ImageInput` (med forhåndsvisning) nu, og brug dem i formularen.
  - [ ] Commit og push med en sigende besked
- [ ] 4.9 Ret blog (PUT): samme formular, udfyldt med data fra loaderen
  - [ ] Commit og push med en sigende besked
- [ ] 4.10 Slet blog (DELETE): en "Slet"-knap i hver række ved siden af "Ret" (ny Button-variant: `smallDanger`).
  Efter slet skal listen opdateres (`useRevalidator()` eller `navigate`). "Er du sikker?" kommer i opgave 5.6.
  - [ ] Commit og push med en sigende besked
- [ ] 4.11 Opret, ret og slet udtalelser (JSON i stedet for FormData)
  - [ ] Commit og push med en sigende besked
- [ ] 4.12 Beskeder: marker som læst/ulæst (PUT `/message`) og slet
  - [ ] Commit og push med en sigende besked
- [ ] 4.13 Brugere: opret, ret og slet. Byg `Select` til rollen, og brug den i UserForm.
  Adgangskoden er valgfri ved ret, man kan ikke slette sig selv eller ændre sin egen rolle.
  - [ ] Commit og push med en sigende besked

## 5. Optimér UX

Nu virker det hele. Brug backoffice som en bruger, og find de steder, hvor man bliver i tvivl:
Sker der noget? Gik det godt? Er listen tom, eller er den ved at blive hentet?
Byg de små komponenter (Figma: "Komponenter") som løsninger på de problemer, og sæt dem ind dér, hvor problemet er.

- [ ] 5.1 `Loading`: Vis en indlæser, mens en loader henter data (`useNavigation()`).
  Tip: Sæt Network til "Slow 4G" i DevTools, så I kan nå at se den.
  - [ ] Commit og push med en sigende besked
- [ ] 5.2 Knapper viser "Gemmer..." og kan ikke klikkes to gange, mens en formular sendes.
  - [ ] Commit og push med en sigende besked
- [ ] 5.3 `Alert`: Pæne fejlbeskeder i jeres `errorElement` og over formularerne (fx forkert login).
  - [ ] Commit og push med en sigende besked
- [ ] 5.4 `EmptyState` med props: `icon`, `title`, `text` og `btn`. Byg `Icon` (ikon i farvet cirkel) samtidig, fordi EmptyState bruger den.
  Vis EmptyState på listerne, når de er tomme. Test fx ved midlertidigt at give tabellen en tom liste.
  - [ ] Commit og push med en sigende besked
- [ ] 5.5 `SearchField` + `filter()` på listerne. EmptyState, når søgningen ikke finder noget.
  - [ ] Commit og push med en sigende besked
- [ ] 5.6 `Modal` og `ConfirmModal` (med `Icon` og en ny Button-variant: `danger`): "Er du sikker?", når man klikker på "Slet"
  - [ ] Commit og push med en sigende besked
- [ ] 5.7 Toasts (react-toastify), når noget er oprettet, rettet eller slettet
  - [ ] Commit og push med en sigende besked
- [ ] 5.8 Fejl ud fra statuskoden: **401** (ikke logget ind, eller token er udløbet) → log ud og send til login.
  **404** → "findes ikke"-besked. **500** → "Der skete en fejl på serveren. Prøv igen."
  Tip: Lad `apiFetch` kaste en fejl med statuskoden, så jeres `errorElement` kan læse den med `useRouteError()`.
  - [ ] Commit og push med en sigende besked

## 6. Afslutning

- [ ] 6.1 Gennemgå alle sider: loading, fejl og tom liste vises pænt.
  - [ ] Commit og push med en sigende besked
- [ ] 6.2 `npm run lint` giver ingen fejl.
  - [ ] Commit og push med en sigende besked
- [ ] 6.3 Ingen `console.log` og ingen inline styles tilbage
  - [ ] Commit og push med en sigende besked
- [ ] 6.4 Sammenlign med Figma, og ret de sidste detaljer.
  - [ ] Commit og push med en sigende besked

## 7. Valgfri udfordring: byg selv på serveren

Til jer, der er færdige før tid. Lav ændringerne i jeres egen kopi af API'et, og test i Postman, før I bruger dem i backoffice.

- [ ] 7.1 Tilføj et nyt felt til blog-modellen, fx `readTime` (læsetid i minutter). Det skal kunne gemmes ved opret og ret, og det skal vises i backoffice.
  - [ ] Commit og push med en sigende besked
- [ ] 7.2 Lav et nyt endpoint, fx GET `/stats` med antal blogs, ulæste beskeder, udtalelser og brugere. Lav route og handler efter samme mønster som de andre, og brug det på Oversigt-siden i stedet for fire kald.
  - [ ] Commit og push med en sigende besked
