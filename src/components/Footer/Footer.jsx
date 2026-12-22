import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import styles from "./Footer.module.css";

// These point to the real, public Netflix pages (opened in a new tab).
const footerLinks = [
  { title: "Audio Description", url: "https://www.netflix.com/browse/audio-description" },
  { title: "Help Centre", url: "https://help.netflix.com" },
  { title: "Gift Cards", url: "https://www.netflix.com/gift-cards" },
  { title: "Media Centre", url: "https://media.netflix.com" },
  { title: "Investor Relations", url: "https://ir.netflix.net" },
  { title: "Jobs", url: "https://jobs.netflix.com" },
  { title: "Terms of Use", url: "https://help.netflix.com/legal/termsofuse" },
  { title: "Privacy", url: "https://help.netflix.com/legal/privacy" },
  { title: "Legal Notices", url: "https://help.netflix.com/legal/notices" },
  { title: "Cookie Preferences", url: "https://help.netflix.com/legal/privacy#cookies" },
  { title: "Corporate Information", url: "https://help.netflix.com/legal/corpinfo" },
  { title: "Contact Us", url: "https://help.netflix.com/contactus" },
];

const socialIcons = [
  { icon: <FaFacebookF />, label: "Facebook", url: "https://www.facebook.com/netflixus" },
  { icon: <FaInstagram />, label: "Instagram", url: "https://www.instagram.com/netflix" },
  { icon: <FaTwitter />, label: "Twitter", url: "https://twitter.com/netflix" },
  { icon: <FaYoutube />, label: "YouTube", url: "https://www.youtube.com/netflix" },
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
            <a
              key={link.title}
              href={link.url}
              className={styles.footerLink}
              target="_blank"
              rel="noopener noreferrer"
            >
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
