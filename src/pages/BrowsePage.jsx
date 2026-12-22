import styles from "./Pages.module.css";
import DisplayRow from "../components/DisplayRow/DisplayRow";
import useRows from "../hooks/useRows.js";

/** A titled page made of category rows: TV Shows, Movies, New & Popular, Languages. */
const BrowsePage = ({ title, rows }) => {
  const { data, retry } = useRows(rows);

  return (
    <div className={styles.browse}>
      <h1 className={styles.heading}>{title}</h1>
      <DisplayRow rows={rows} data={data} onRetry={retry} />
    </div>
  );
};

export default BrowsePage;
