/* Udtalelser - samme opbygning som Blogs (GET /reviews).

   Opgave:
   - Prøv selv: brug Blogs.jsx som skabelon, men med reviews-data.

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */

import { useFetch } from "../../hooks/useFetch";
import styles from "../listPage.module.css";

export const Reviews = () => {
  const { data, error, loading } = useFetch('reviews');

  if (loading) {
    return <p>Loading</p>;
  }

  return (
    <section className={styles.toolbar}>
      {error && <p>{error}</p>}
      <ul>
        {data.map((rev) => (
          <li key={rev._id}>{rev.author}</li>
        ))}
      </ul>
    </section>
  );
};
