import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef([]);

  const navButtons = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/' },
    { name: 'Contact Us', path: '/' },
    { name: 'FAQ', path: '/' }
  ];

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  useEffect(() => {
    const activeIndex = navButtons.findIndex((btn) => btn.path === location.pathname);
    const activeTab = navRef.current[activeIndex];

    if (activeTab) {
      const { offsetLeft, offsetWidth } = activeTab;
      setUnderlineStyle({
        left: offsetLeft,
        width: offsetWidth
      });
    }
  }, [location.pathname]);

  const styles = {
    header: {
      position: 'sticky',
      top: 0,
      zIndex: 999,
      backgroundColor: 'white',
      padding: '16px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid #e0e0e0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    },
    logo: {
      fontWeight: 'bold',
      fontSize: '1.7rem',
      color: '#333'
    },
    nav: {
      display: 'flex',
      gap: '32px',
      position: 'relative'
    },
    navTab: (isActive) => ({
      position: 'relative',
      fontSize: '15px',
      fontWeight: isActive ? '600' : '500',
      color: isActive ? '#4460f1' : '#555',
      background: 'transparent',
      border: 'none',
      outline: 'none',
      cursor: 'pointer',
      paddingBottom: '6px',
      transition: 'color 0.3s ease-in-out',
      backgroundClip: 'padding-box'
    }),
    underline: {
      position: 'absolute',
      bottom: 0,
      height: '2px',
      backgroundColor: '#4460f1',
      transition: 'all 0.3s ease',
      ...underlineStyle
    },
    loginBtn: {
      padding: '10px 20px',
      backgroundColor: '#6c63ff',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '500'
    },
    logoutBtn: {
      padding: '10px 20px',
      backgroundColor: '#ff4d4f',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '500'
    }
  };

  const handleLogin = () => navigate('/login');
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>CodeCanvas</div>

      <nav style={styles.nav}>
        {navButtons.map((btn, idx) => {
          const isActive = location.pathname === btn.path;
          return (
            <button
              key={btn.name}
              ref={(el) => (navRef.current[idx] = el)}
              onClick={() => navigate(btn.path)}
              style={styles.navTab(isActive)}
            >
              {btn.name}
            </button>
          );
        })}
        <div style={styles.underline} />
      </nav>

      {isLoggedIn ? (
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <button style={styles.loginBtn} onClick={handleLogin}>
          Login
        </button>
      )}
    </header>
  );
}

export default Navbar;
