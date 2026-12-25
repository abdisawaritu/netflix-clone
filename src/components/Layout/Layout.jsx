import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";

// A client-side route change keeps the old scroll position; start at the top.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const Layout = () => {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        {/* Scoped to the page content so a failing page leaves the header and
            footer intact and the user can still navigate away. The pathname
            key clears a previous error when the route changes. */}
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
};

export default Layout;
