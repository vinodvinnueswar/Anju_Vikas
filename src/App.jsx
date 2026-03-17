import React, { useState } from 'react';
import Home from './pages/Home';
import OpenScreen from './components/OpenScreen'; // adjust path
import './App.css';

const App = () => {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && <OpenScreen onEnter={() => setEntered(true)} />}
      {entered && <Home />}
    </>
  );
};

export default App;