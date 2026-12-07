/* AuthProvider.jsx - holder styr på, hvem der er logget ind.

   Opgave:
   - Gem token og user i state OG i localStorage, så login overlever et reload.
   - Lav funktionerne login (POST /auth/signin) og logout.
   - Kun brugere med rollen "admin" må logge ind i backoffice.
   - Del token, user, login og logout via <AuthContext.Provider>.
   - Pak AuthProvider uden om jeres routing i main.jsx. */
