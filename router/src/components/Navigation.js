import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  return (
    <nav style={{
      backgroundColor: '#f8f9fa',
      padding: '15px 20px',
      borderBottom: '2px solid #e9ecef',
      marginBottom: '20px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{ margin: 0, color: '#495057' }}>Мое Приложение</h2>
        
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link 
            to="/" 
            style={{
              padding: '8px 16px',
              textDecoration: 'none',
              color: location.pathname === '/' ? '#fff' : '#007bff',
              backgroundColor: location.pathname === '/' ? '#007bff' : 'transparent',
              borderRadius: '5px',
              border: '1px solid #007bff',
              transition: 'all 0.3s ease'
            }}
          >
            Главная
          </Link>
          
          <Link 
            to="/about" 
            style={{
              padding: '8px 16px',
              textDecoration: 'none',
              color: location.pathname === '/about' ? '#fff' : '#28a745',
              backgroundColor: location.pathname === '/about' ? '#28a745' : 'transparent',
              borderRadius: '5px',
              border: '1px solid #28a745',
              transition: 'all 0.3s ease'
            }}
          >
            О нас
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;