import React from 'react';
import styles from './Footer.module.css'; 

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <p className={styles.text}>
          &copy; {new Date().getFullYear()} pico. All rights reserved.
        </p>
        <p className={`${styles.text} ${styles.subtext}`}>
          QR Code Generator
        </p>
      </div>
    </footer>
  );
}

export default Footer;