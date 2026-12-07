/* ConfirmModal - "Er du sikker?"-dialog, før noget bliver slettet.

   Opgave:
   - Byg den OVENPÅ Modal-komponenten.
   - Props: isOpen, title, text, onConfirm, onCancel.
   - To knapper: "Annuller" og "Ja, slet" (Button med variant="danger").
   - Ikon: Modalen bruges kun til at slette, så skraldespanden kan stå fast i komponenten:
       <Icon variant="danger"><TrashIcon /></Icon>   (TrashIcon fra icon/icons.js)

   Styling er klar i confirmModal.module.css:
     import styles from "./confirmModal.module.css";
   Klasser: content, buttons
   Global klasse: muted (grå tekst). <h2> inde i .content styles automatisk. */
