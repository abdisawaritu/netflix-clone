import "./App.css";
import { Route, Routes } from "react-router";
import AppProviders from "./context/AppProviders";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import BrowsePage from "./pages/BrowsePage";
import MyList from "./pages/MyList";
import Search from "./pages/Search";
import Message from "./pages/Message";
import {
  LANGUAGE_ROWS,
  LATEST_ROWS,
  MOVIE_ROWS,
  TV_ROWS,
} from "./utility/rowDefinitions.js";

// `key` makes React remount BrowsePage per route so rows never leak across pages.
function App() {
  return (
    <AppProviders>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tv-shows" element={<BrowsePage key="tv" title="TV Shows" rows={TV_ROWS} />} />
          <Route path="movies" element={<BrowsePage key="movies" title="Movies" rows={MOVIE_ROWS} />} />
          <Route path="latest" element={<BrowsePage key="latest" title="New & Popular" rows={LATEST_ROWS} />} />
          <Route
            path="browse/languages"
            element={<BrowsePage key="languages" title="Browse by Language" rows={LANGUAGE_ROWS} />}
          />
          <Route path="my-list" element={<MyList />} />
          <Route path="search" element={<Search />} />
          <Route
            path="account"
            element={
              <Message title="Account">
                Accounts and sign-in aren&apos;t part of this demo.
              </Message>
            }
          />
          <Route
            path="*"
            element={
              <Message title="Page not found">
                We couldn&apos;t find the page you were looking for.
              </Message>
            }
          />
        </Route>
      </Routes>
    </AppProviders>
  );
}

export default App;
