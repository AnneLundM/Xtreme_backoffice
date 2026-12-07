/* Alert - besked-boks over en formular eller liste (fx "Udfyld de markerede felter").
   Bruges også til at vise fejlen, når data ikke kan hentes fra API'et.

   Opgave:
   - Props: variant ("error", "success", "warning") og children.
   - Ikonet følger varianten, så det behøver ikke være en prop. Tip: læg ikonerne i et objekt,
     fx const alertIcons = { error: ErrorIcon, success: SuccessIcon, warning: WarningIcon }
     (ikonerne importeres fra icon/icons.js), og vis det med <AlertIcon className={styles.icon} />.
   - Her bruges IKKE Icon-komponenten: Alert-ikonet er lille og uden cirkel.
   - Grundklassen .alert + en klasse for varianten:
     className={`${styles.alert} ${styles[variant]}`}

   Styling er klar i alert.module.css:
     import styles from "./alert.module.css";
   Klasser: alert, icon, error, success, warning */
