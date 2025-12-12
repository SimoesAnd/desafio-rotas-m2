import React, { useState } from 'react';
import styles from './voluntario.module.scss';

const Voluntario = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // Componente que exibe a mensagem de sucesso 
  const SuccessMessage = () => (
    <div className={styles.successBox}>
      <div className={styles.checkIcon}>
        <span className={styles.checkMark}></span> 
      </div>
      <p>Cadastro realizado com sucesso. Entraremos em contato para mais informações.</p>
    </div>
  );

  // Componente que exibe o formulário 
  const RegistrationForm = () => (
    <div className={styles.formCard}>
      <h2>Inscrição para Voluntários</h2>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <h4 className={styles.subTitle}>Dados Pessoais</h4>
        <div className={styles.fieldRow}>
          <input type="text" placeholder="Seu Nome *" required />
          <input type="email" placeholder="Seu Email *" required />
        </div>
        <div className={styles.fieldRow}>
          <input type="tel" placeholder="Seu Telefone *" required />
        </div>

        <h4 className={styles.subTitle}>Mensagem Adicional</h4>
        <textarea 
          rows="5" 
          placeholder="Conte-nos porque você quer ser voluntário..."
        />
        
        <p className={styles.contactInfo}>
          Entraremos em contato para mais informações
        </p>
        
        <button type="submit" className={styles.submitButton}>
          Enviar Inscrição
        </button>
      </form>
    </div>
  );

  return (
    <main className={styles.voluntarioPage}>
      
      {/* SEÇÃO DE INTRODUÇÃO E BENEFÍCIOS */}
      <section className={styles.introSection}>
        <div className={styles.container}>
          <h1>Seja Voluntário</h1>
          <p className={styles.tagline}>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>

          <div className={styles.benefitsContainer}>
            <div className={styles.benefitBox}>
              <h3>Impacto Direto</h3>
              <p>Sua dedicação salva vidas e transforma comunidades.</p>
            </div>
            <div className={styles.benefitBox}>
              <h3>Crescimento Pessoal</h3>
              <p>Desenvolva habilidades e cresça profissionalmente</p>
            </div>
            <div className={styles.benefitBox}>
              <h3>Comunidade</h3>
              <p>Faça parte de uma rede de profissionais comprometidos</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO CONDICIONAL: FORMULÁRIO OU SUCESSO */}
      <section className={styles.formSection}>
        {isSubmitted ? <SuccessMessage /> : <RegistrationForm />}
      </section>
      
    </main>
  );
};

export default Voluntario;