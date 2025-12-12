import React from 'react';
import { useNavigate } from 'react-router-dom'; // Para navegar via botão
import styles from './home.module.scss';
import MedicoVoluntario from '../../assets/medicovoluntario.png';

const Home = () => {
  const navigate = useNavigate();

  return (
    <main>
      {/*  SEÇÃO 1: Saúde e cuidado sem barreiras */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <p className={styles.tag}>
            <span role="img" aria-label="Saúde">🩺</span> Saúde para todos
          </p>
          <h1>Saúde e cuidado sem barreiras</h1>
          <p className={styles.description}>
            Um projeto dedicado a oferecer atendimento médico e odontológico gratuito para pessoas que mais precisam na nossa comunidade.
          </p>
          <div className={styles.actions}>
            <button 
              className={styles.primaryButton}
              onClick={() => navigate('/voluntario')}
            >
              Seja Voluntário
            </button>
            <button className={styles.secondaryButton}>
              Como Ajudar
            </button>
          </div>
        </div>
        <div className={styles.heroImage}>

            <img 
                src={MedicoVoluntario} 
                alt="Médico voluntário sorrindo" 
                className={styles.doctorImage} 
            />
         </div>
    </section>

      {/*  SEÇÃO 2: Fundo Verde Escuro */}
      <section className={styles.missionSection}>
        <h2>Nossa Missão</h2>
        <p className={styles.missionTagline}>
          Transformar vidas através do acesso universal a saúde de qualidade
        </p>
        <div className={styles.pillarsContainer}>
          <div className={styles.pillar}>
            <h3>Acesso Equitativo</h3>
            <p>Garantir que todos tenham acesso a cuidados médicos de qualidade, independentemente de sua condição financeira.</p>
          </div>
          <div className={styles.pillar}>
            <h3>Comunidade Forte</h3>
            <p>Construir uma rede de profissionais de saúde dedicados a servir com competência e profissionalismo.</p>
          </div>
          <div className={styles.pillar}>
            <h3>Bem-estar Total</h3>
            <p>Oferecer atendimento integral em medicina geral e odontologia para melhorar a qualidade de vida.</p>
          </div>
        </div>
      </section>

      {/*  SEÇÃO 3: IMPACTO (Números) */}
      <section className={styles.impactSection}>
        <h2>Nosso Impacto</h2>
        <p className={styles.impactTagline}>
          Transformando a saúde de nossa comunidade, um paciente de cada vez
        </p>
        <div className={styles.statsContainer}>
          <div className={styles.statBox}>
            <p className={styles.statNumber}>2.500+</p>
            <p className={styles.statLabel}>Pessoas Atendidas</p>
          </div>
          <div className={styles.statBox}>
            <p className={styles.statNumber}>150+</p>
            <p className={styles.statLabel}>Profissionais Voluntários</p>
          </div>
          <div className={styles.statBox}>
            <p className={styles.statNumber}>98%</p>
            <p className={styles.statLabel}>Satisfação dos Pacientes</p>
          </div>
          <div className={styles.statBox}>
            <p className={styles.statNumber}>5+</p>
            <p className={styles.statLabel}>Anos de Dedicação</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;