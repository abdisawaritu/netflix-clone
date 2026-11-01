import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import styles from "./Footer.module.css";

const footerLinks = [
  {
    title: "Audio Description",
    url: "#",
  },
  {
    title: "Help Centre",
    url: "#",
  },
  {
    title: "Gift Cards",
    url: "#",
  },
  {
    title: "Media Centre",
    url: "#",
  },
  {
    title: "Investor Relations",
    url: "#",
  },
  {
    title: "Jobs",
    url: "#",
  },
  {
    title: "Terms of Use",
    url: "#",
  },
  {
    title: "Privacy",
    url: "#",
  },
  {
    title: "Legal Notices",
    url: "#",
  },
  {
    title: "Cookie Preferences",
    url: "#",
  },
  {
    title: "Corporate Information",
    url: "#",
  },
  {
    title: "Contact Us",
    url: "#",
  },
];

const socialIcons = [
  { icon: <FaFacebookF />, label: "Facebook", url: "#" },
  { icon: <FaInstagram />, label: "Instagram", url: "#" },
  { icon: <FaTwitter />, label: "Twitter", url: "#" },
  { icon: <FaYoutube />, label: "YouTube", url: "#" },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Social Media Icons */}
        <div className={styles.socialIcons}>
          {socialIcons.map((social) => (
            <a
              key={social.label}
              href={social.url}
              className={styles.socialLink}
              aria-label={social.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Footer Links Grid */}
        <div className={styles.linksGrid}>
          {footerLinks.map((link) => (
            <a key={link.title} href={link.url} className={styles.footerLink}>
              {link.title}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className={styles.copyright}>&copy; 1997-2026 Netflix, Inc.</p>
      </div>
    </footer>
  );
}

export default Footer;
