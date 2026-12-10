/* Blogs - liste over blogindlæg (se Figma: Blogs liste/indlæser/tom/fejl/slet).

   Opgave:
   - Hent blogs fra API'et (GET /blogs), som I plejer (opgave 3.1).
     Bagefter bygger I om, så en loader henter dem (opgave 3.4).
   - Loading, Alert, SearchField, EmptyState og ConfirmModal nedenfor bygger I i afsnit 5.
   - Vis Loading, mens de hentes, og en Alert med fejlen, hvis det fejler.
   - Vis dem i en tabel (globale klasser fra styles/table.css).
   - Søgefelt (SearchField + filter()).
   - EmptyState, når der ingen blogs er.
   - "Ret" linker til ret-siden. "Slet" åbner ConfirmModal (DELETE /blog/:id).

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */

import { useFetch } from "../../hooks/useFetch";
import styles from "../listPage.module.css";

export const Blogs = () => {
  const { data, error, loading } = useFetch('blogs');

  if (loading) {
    return <p>Loading</p>;
  }

  return (
    <section className={styles.toolbar}>
      {error && <p>{error}</p>}
      <ul>
        {data.map((blog) => (
          <li key={blog._id}>{blog.title}</li>
        ))}
      </ul>
    </section>
  );
};
