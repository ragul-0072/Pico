// src/components/Header.jsx

import React from 'react';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`}>
        <a href="/" className={styles.logoLink}>
          <img src="/PICO.png" alt="pico Logo" className={styles.logoImage} />
          <span className={styles.logoText}>
            pico
          </span>
        </a>
        <div className={styles.featureList}>
          <span>Text & Links</span>
          <span>Image Uploads</span>
          <span>Custom Logos</span>
        </div>

      </nav>
    </header>
  );
}

export default Header;