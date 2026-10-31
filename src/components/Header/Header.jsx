import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router";
import { Search, Bell, User, ChevronDown } from "lucide-react";

const Header = () => {
  //const [isSearchOpen, setIsSearchOpen] = useState(false);
  //const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [isScrolled, setIsScrolled]=useState(false)

  useEffect(()=>{
    const handlerScroll =()=>{
        if(window.screenY>50)
        {
            setIsScrolled(true)
        }
        else{
            setIsScrolled(false)
        }
    }
    window.addEventListener('scroll', handlerScroll);
    return() => window.removeEventListener('scroll', handlerScroll)
  },[])

  return (
    <header className={`${styles.header} ${isScrolled? styles.scrolled:""}`}>
      <div className={styles.container}>
        {/* logo  */}
        <img className={styles.logo} src={logo} alt="logo" />

        {/* Naviagation list */}
        <nav className={styles.nav}>
          <Link className={styles.navLink} href="">
            Home
          </Link>
          <Link className={styles.navLink} href="">
            TV Shows
          </Link>
          <Link className={styles.navLink} href="">
            Movies
          </Link>
          <Link className={styles.navLink} href="">
            New & Popular
          </Link>
          <Link className={styles.navLink} href="">
            My List
          </Link>
          <Link className={styles.navLink} href="">
            Browse by Languages
          </Link>
        </nav>

        {/* Right side sections  */}       
      </div>
    </header>
  );
};

export default Header;