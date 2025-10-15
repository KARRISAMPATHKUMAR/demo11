import React, { useState } from 'react';

const App = () => {
  const [theme, setTheme] = useState('light');

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  const bgColor = theme === 'light' ? '#fff' : '#333';
  const textColor = theme === 'light' ? '#000' : '#fff';

  return (
    <div style={{ backgroundColor: bgColor, color: textColor, padding: '20px' }}>
      <h1>Theme Toggle</h1>
      <p>Current: {theme}</p>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'}
      </button>
    </div>
  );
}

export default App;