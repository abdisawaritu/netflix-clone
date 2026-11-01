import React from 'react'
import netflixlogoimage from "../../Resources/ImagesForInitialUse/image/logo.png"
import {Play, Info} from "lucide-react"
import "./BannerUI.module.css"
import styles from "./BannerUI.module.css"

function BannerUI() {
    
  return (
    <div className={styles.banner}>
      <div className={styles.contents}>
        {/* Here is the banner image */}
        <img
          className={styles.logo}
          src={netflixlogoimage}
          alt="netflix-logo"
        />
        {/* here is the banner title */}
        <h1 className={styles.title}>Bridgerton</h1>
        {/* here is the banner description */}
        <h2 className={styles.description}>
          Shondaland's Emmy-winning series brings Julia Quinn's novels to life,
          as eight siblings seek their perfect match amid london's scandals and
          soircees
        </h2>
      </div>

      <div className={styles.buttons}>
        {/* here goes the button */}
        <button className={styles.button}>
          <Play size={30} />

          <p>play</p>
        </button>
        <button className={styles.button}>
          <Info size={30} />
          <p>My list</p>
        </button>
      </div>
      <div className={styles.fade}></div>
    </div>
  );
}

export default BannerUI
