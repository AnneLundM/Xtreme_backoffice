/* Icon - ikon i en farvet cirkel (se Figma: tom liste og "Er du sikker?").

   Opgave:
   - Props: children (selve ikonet) og variant ("primary" = orange, "danger" = rød).
   - Grundklassen .icon + farveklassen:
       <span className={`${styles.icon} ${styles[variant]}`}>{children}</span>
   - Brug den i EmptyState og ConfirmModal, fx:
       <Icon variant="danger"><TrashIcon /></Icon>

   Styling er klar i icon.module.css:
     import styles from "./icon.module.css";
   Klasser: icon, primary, danger */
