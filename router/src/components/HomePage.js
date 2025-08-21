import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Главная страница</h1>
      <p>Добро пожаловать на главную страницу нашего приложения!</p>
      <p>Здесь вы найдете основную информацию о нашем сервисе.</p>
      
      <nav style={{ marginTop: '20px' }}>
        <Link 
          to="/about" 
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            display: 'inline-block'
          }}
        >
          Перейти на страницу "О нас"
        </Link>
      </nav>
    </div>
  );
}

export default HomePage;