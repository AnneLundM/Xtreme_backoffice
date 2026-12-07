/* Sidebar - den sorte menu til venstre.

   Opgave (opgave 2.3 - sæt den ind på sin plads i BackofficeLayout med det samme):
   - Logo øverst.
   - Læg menupunkterne i et array ({ to, label, icon }) og lav dem med map().
   - Brug NavLink, og giv det aktive punkt en anden klasse
     (className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}).
   - Menupunkter: Oversigt, Blogs, Udtalelser, Beskeder, Brugere.

   Styling er klar i sidebar.module.css:
     import styles from "./sidebar.module.css";
   Klasser: sidebar, brand, logo, brandText, nav, section, sectionTitle, link, icon, active
   <ul> inde i .section styles automatisk. */
