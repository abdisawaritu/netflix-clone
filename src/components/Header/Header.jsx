import logo from "../../assets/image/logo.png";
import { Link } from "react-router";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";
import { useEffect, useRef, useState } from "react";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsProfileOpen(false);
        setIsMobileNavOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
    >
      <div className={styles.container}>
        {/* logo */}
        <Link to="/">
          <img className={styles.logo} src={logo} alt="Netflix Logo" />
        </Link>

        {/* Mobile Navigation ("Browse ▾" dropdown on tablet & mobile) */}
        <div className={styles.mobileNav}>
          <button
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className={styles.browseButton}
            aria-label="Browse Categories"
          >
            <span>Browse</span>
            <ChevronDown
              size={15}
              className={`${styles.browseChevron} ${
                isMobileNavOpen ? styles.rotateChevron : ""
              }`}
            />
          </button>

          {isMobileNavOpen && (
            <div className={styles.mobileNavMenu}>
              <Link
                to="/"
                onClick={() => setIsMobileNavOpen(false)}
                className={styles.mobileNavLink}
              >
                Home
              </Link>
              <Link
                to="/tv-shows"
                onClick={() => setIsMobileNavOpen(false)}
                className={styles.mobileNavLink}
              >
                TV Shows
              </Link>
              <Link
                to="/movies"
                onClick={() => setIsMobileNavOpen(false)}
                className={styles.mobileNavLink}
              >
                Movies
              </Link>
              <Link
                to="/latest"
                onClick={() => setIsMobileNavOpen(false)}
                className={styles.mobileNavLink}
              >
                New & Popular
              </Link>
              <Link
                to="/my-list"
                onClick={() => setIsMobileNavOpen(false)}
                className={styles.mobileNavLink}
              >
                My List
              </Link>
              <Link
                to="/browse/languages"
                onClick={() => setIsMobileNavOpen(false)}
                className={styles.mobileNavLink}
              >
                Browse by Language
              </Link>
            </div>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className={styles.nav}>
          <Link className={styles.navLink} to="/">
            Home
          </Link>
          <Link className={styles.navLink} to="/tv-shows">
            TV Shows
          </Link>
          <Link className={styles.navLink} to="/movies">
            Movies
          </Link>
          <Link className={styles.navLink} to="/latest">
            New & Popular
          </Link>
          <Link className={styles.navLink} to="/my-list">
            My List
          </Link>
          <Link className={styles.navLink} to="/browse/languages">
            Browse by Language
          </Link>
        </nav>

        {/* Right Side Section */}
        <div className={styles.rightSection}>
          {/* Search */}
          <div className={styles.searchContanier}>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={styles.searchButton}
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            {isSearchOpen && (
              <input
                type="text"
                placeholder="Titles, people, genres"
                autoFocus
                className={styles.searchInput}
              />
            )}
          </div>

          {/* Notification */}
          <button className={styles.iconButton} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notificationBadge}>4</span>
          </button>

          {/* Profile */}
          <div className={styles.profileContanier}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={styles.profileButton}
              aria-label="Account Menu"
            >
              <div className={styles.profileAvator}>
                <User size={18} />
              </div>
              <ChevronDown
                size={14}
                className={`${styles.profileChevron} ${
                  isProfileOpen ? styles.rotateChevron : ""
                }`}
              />
            </button>

            {isProfileOpen && (
              <div className={styles.profileMenu}>
                <Link
                  to="/account"
                  onClick={() => setIsProfileOpen(false)}
                  className={styles.profileMenuItem}
                >
                  Account
                </Link>
                <Link
                  to="/help"
                  onClick={() => setIsProfileOpen(false)}
                  className={styles.profileMenuItem}
                >
                  Help Center
                </Link>
                <hr className={styles.profileMenuDivider} />
                <button
                  onClick={() => setIsProfileOpen(false)}
                  className={styles.profileMenuItem}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

