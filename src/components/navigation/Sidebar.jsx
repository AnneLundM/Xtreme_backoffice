import { NavLink } from "react-router-dom";
import styles from "./sidebar.module.css";
import logo from "/logo.png";
import {
  FileIcon,
  GridIcon,
  MailIcon,
  StarIcon,
  UsersIcon,
} from "../icon/icons";

export const Sidebar = () => {
  const links = [
    { path: "/backoffice", label: "Oversigt", icon: <GridIcon  />, end: true },
    { path: "/backoffice/blogs", label: "Blogindlæg", icon: <FileIcon /> },
    { path: "/backoffice/messages", label: "Beskeder", icon: <MailIcon /> },
    { path: "/backoffice/reviews", label: "Udtalelser", icon: <StarIcon /> },
    { path: "/backoffice/users", label: "Brugere", icon: <UsersIcon /> },
  ];

  return (
    <div className={styles.sidebar}>
      <section className={styles.section}>
        <div className={styles.brand}>
          <img src={logo} alt='logo' className={styles.logo} />
          <p className={styles.brandText}>Backoffice</p>
        </div>
        <nav className={styles.nav}>
          <ul>
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.end}
                  className={({ isActive }) =>
                    isActive ? `${styles.link} ${styles.active}` : styles.link
                  }>
                  <span className={styles.icon}>{link.icon}</span>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </div>
  );
};
