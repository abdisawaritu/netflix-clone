import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";

/**
 * Renders one slider per row definition.
 * `rows` = row definitions, `data` = result of useRows(rows).data
 */
const DisplayRow = ({ rows, data, onRetry }) => (
  <div className={styles.mainWrapper}>
    {rows.map((row) => (
      <SlideShow
        key={row.key}
        title={row.title}
        movies={data[row.key]?.items ?? []}
        status={data[row.key]?.status ?? "loading"}
        onRetry={() => onRetry(row.key)}
      />
    ))}
  </div>
);

export default DisplayRow;
