import { Link } from "react-router";
import styles from "./Pages.module.css";

/** Simple page for "Account" and for unknown URLs (404). */
const Message = ({ title, children }) => (
  <div className={styles.page}>
    <h1 className={styles.heading}>{title}</h1>
    <p className={styles.message}>
      {children} <Link to="/">Back to home</Link>
    </p>
  </div>
);

export default Message;
