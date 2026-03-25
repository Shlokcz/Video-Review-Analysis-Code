import React from "react";
import styles from "./navbar.module.css";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logoTitleContainer}>
        <div className={styles.logoContainer}>
          <Image
            src="/logo.jpg"
            alt="Logo"
            fill
            style={{ objectFit: "contain" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className={styles.titleContainer}>
          <p>ContactLens</p>
        </div>
      </div>

      <div className={styles.navbarContentsContainer}>
        <ul className={styles.navbarContents}>
            <li>Home</li>
            <li>Labels</li>
            <li>Manage</li>
            <li>Analyze</li>
            <li>Video</li>
        </ul>
      </div>

      <div className={styles.getaquoteContainer}>
        <button>Get a Quote</button>
      </div>
    </nav>
  );
};

export default Navbar;
