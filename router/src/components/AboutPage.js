import React from 'react';
import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>О нас</h1>
      <p>Мы - команда разработчиков, создающих современные веб-приложения.</p>
      <p>Наша миссия - делать интернет лучше и удобнее для пользователей.</p>
      
      <nav style={{ marginTop: '20px' }}>
        <Link 
          to="/" 
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            display: 'inline-block'
          }}
        >
          Вернуться на главную
        </Link>
      </nav>
    </div>
  );
}

export default AboutPage;