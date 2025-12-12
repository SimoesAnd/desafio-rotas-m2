import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Home from './pages/home/Home';
import Voluntario from './pages/voluntario/Voluntario';
import './globalStyle.scss'; 

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/voluntario" element={<Voluntario />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;