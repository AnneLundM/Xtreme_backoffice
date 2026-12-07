/* Beskeder - fra kontaktformularen på hjemmesiden.

   Opgave:
   - Hent beskeder fra API'et (GET /messages).
   - Faner/filter: Alle, Ulæste, Læste.
   - Marker som læst/ulæst: PUT /message med { id, status: !status }.
   - Slet (ConfirmModal kommer i opgave 5.6). Admin kan ikke oprette beskeder.
   - Kræver token, når API'et kører med USE_JWT=true (opgave 4.6).

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */
