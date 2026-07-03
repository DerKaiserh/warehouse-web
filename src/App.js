import logo from './logo.svg';
import './App.css';
import React from 'react';

const Inventory = React.lazy(() => import('./pages/inventory/Inventory'))

function App() {
  return (<Inventory></Inventory>
  );
}

export default App;
