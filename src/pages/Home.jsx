import Banner from "../components/Banner/Banner";
import DisplayRow from "../components/DisplayRow/DisplayRow";
import useRows from "../hooks/useRows.js";
import { HOME_ROWS } from "../utility/rowDefinitions.js";

const Home = () => {
  const { data, retry } = useRows(HOME_ROWS);
  // The banner reuses the "Popular on Netflix" list instead of fetching it again.
  const originals = data.originals;

  return (
    <>
      <Banner items={originals.items} loading={originals.status === "loading"} />
      <DisplayRow rows={HOME_ROWS} data={data} onRetry={retry} />
    </>
  );
};

export default Home;
