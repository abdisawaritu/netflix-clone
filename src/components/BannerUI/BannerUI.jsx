import React from 'react'
import netflixlogoimage from "../../Resources/ImagesForInitialUse/image/logo.png"
import {Play, Info} from "lucide-react"
import "./BannerUI.css"
// import styles from "./BannerUI.css"

function BannerUI() {
    
  return (
    
    <div className="banner">
      <div className='contents'>{/* Here is the banner image */}
        <img className='logo' src={netflixlogoimage} alt="netflix-logo" />
        {/* here is the banner title */}
        <h1 className='title'>Bridgerton</h1>
        {/* here is the banner description */}
        <h2 className='description'>Shondaland's Emmy-winning series brings Julia Quinn's novels to life, as eight siblings seek their perfect match amid london's scandals and soircees</h2>
      </div>

      <div className="buttonsection buttons">
        {/* here goes the button */}
     <button className='button'>
        <Play size={30}/>
        
        <p>play</p></button>
     <button className='button'>
        <Info size={30}/>
        <p>My list</p></button>

      </div>
      <div className="fade"></div>
    </div>
  );
}

export default BannerUI
