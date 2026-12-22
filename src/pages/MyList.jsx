import { Link } from "react-router";
import styles from "./Pages.module.css";
import PosterGrid from "../components/PosterGrid/PosterGrid";
import { useMyList } from "../context/hooks.js";

const MyList = () => {
  const { items } = useMyList();

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>My List</h1>
      {items.length === 0 ? (
        <p className={styles.message}>
          Your list is empty. Use the + button on any title (or the My List
          button on the home banner) to save it here.{" "}
          <Link to="/">Browse titles</Link>
        </p>
      ) : (
        <PosterGrid items={items} />
      )}
    </div>
  );
};

export default MyList;
