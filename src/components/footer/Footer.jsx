import React from 'react';
import { FaHeart, FaFacebook, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { MdEmail, MdLocalPhone, MdLocationOn } from 'react-icons/md';
import styles from './footer.module.scss'; 

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Coluna 1: Logo e Descrição */}
        <div className={styles.logoCol}>
          <div className={styles.logoBlock}>
            <div className={styles.icon}>
              <FaHeart style={{ color: 'white', fontSize: '14px' }} /> 
            </div>
            <span className={styles.title}>Médicos & Dentistas</span>
          </div>
          <p className={styles.description}>
            Saúde e cuidado sem barreiras para toda comunidade.
          </p>
        </div>
        
        {/* Coluna 2: Contato */}
        <div className={styles.col}>
          <h4 className={styles.heading}>Contato</h4>
          <div className={styles.contactInfo}>
            <p><MdEmail className={styles.contactIcon} /> contatoAndrews@VaiNaWeb.com</p>
            <p><MdLocalPhone className={styles.contactIcon} /> (11) 99999-9999</p>
            <p><MdLocationOn className={styles.contactIcon} /> Rio de Janeiro, Brasil</p>
          </div>
        </div>
        
        {/* Coluna 3: Redes Sociais */}
        <div className={styles.col}>
          <h4 className={styles.heading}>Redes Sociais</h4>
          <ul className={styles.socialList}>
            {/* 3. Usando ícones vetoriais ao lado dos nomes */}
            <li><a href="#" className={styles.link}><FaFacebook className={styles.socialIcon} /> Facebook</a></li>
            <li><a href="#" className={styles.link}><FaInstagram className={styles.socialIcon} /> Instagram</a></li>
            <li><a href="#" className={styles.link}><FaLinkedinIn className={styles.socialIcon} /> LinkedIn</a></li>
          </ul>
        </div>

        {/* Direitos Autorais */}
        <div className={styles.copyright}>
          <p>
            © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;