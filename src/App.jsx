import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import AppRouter from './routes/AppRouter';
import { selectTheme } from './redux/slices/uiSlice';

const App = () => {
  const theme = useSelector(selectTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  return <AppRouter />;
};

export default App;
