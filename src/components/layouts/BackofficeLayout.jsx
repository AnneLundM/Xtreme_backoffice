/* BackofficeLayout - rammen om ALLE backoffice-sider.

   Opgave:
   - Sidebar til venstre, Topbar øverst og selve siden i midten.
   - Start med {children} til siden i midten (opgave 2.2), og pak hver side ind i ruterne:
       <BackofficeLayout><Blogs /></BackofficeLayout>
   - I opgave 3.3 bliver layoutet en layout-route, og {children} skiftes ud med <Outlet />.
   - Byg rammen først (opgave 2.2) med tomme pladser til Sidebar og Topbar,
     og sæt dem ind, efterhånden som I bygger dem (opgave 2.3 og 2.4).
   - Placér <ToastContainer /> her, så toasts virker på alle sider (opgave 5.7).

   Styling er klar i backofficeLayout.module.css:
     import styles from "./backofficeLayout.module.css";
   Klasser: layout, main, content */

import { Outlet } from "react-router-dom";
import { Sidebar } from "../navigation/Sidebar";
import { Topbar } from "../navigation/Topbar";
import styles from "./backofficeLayout.module.css";

export const BackofficeLayout = () => {
  return (
    <section className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>
        <Topbar />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </section>
  );
};
