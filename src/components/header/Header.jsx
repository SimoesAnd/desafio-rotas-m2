import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa'; 
import styles from './header.module.scss';

const Header = () => {
  const headerGreen = '#046a38'; 
  
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <div className={styles.icon}>
          <FaHeart style={{ color: headerGreen, fontSize: '24px' }} /> 
        </div>
        <span>Médicos & Dentistas</span>
      </Link>
      <nav className={styles.nav}>
        <Link to="/" className={styles.navLink}>
          Home
        </Link>
        <Link to="/voluntario" className={styles.volunteerButton}>
          Seja Voluntário
        </Link>
      </nav>
    </header>
  );
};

export default Header;