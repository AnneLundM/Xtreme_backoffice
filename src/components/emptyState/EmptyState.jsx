/* EmptyState - vises, når en liste er tom (se Figma: "Blogs - tom").

   Opgave:
   - Props: icon, title, text og btn (fx en "Opret"-knap). Brug:
       <EmptyState
         icon={<InboxIcon />}
         title="Ingen blogindlæg endnu"
         text="Når du opretter et blogindlæg, vises det her og på hjemmesiden."
         btn={<Button>Opret nyt blogindlæg</Button>}
       />
   - Vis ikonet i Icon-komponenten: <Icon variant="primary">{icon}</Icon>
   - Ekstra: Giv icon en standardværdi (fx icon = <InboxIcon />), og vis kun btn, hvis den findes.

   Styling er klar i emptyState.module.css:
     import styles from "./emptyState.module.css";
   Klasser: empty
   Global klasse: muted (grå tekst). <h2> og <p> inde i .empty styles automatisk. */
