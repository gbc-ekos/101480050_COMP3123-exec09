import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  const [personalData] = useState({
    fullName: "Eduard Kosenko",
    studentId: "101480050"
  });

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      </header>
      <main>
        <h1>Welcome to Fullstack Development - I</h1>
        <h2>React JS Programming Week09 Lab exercise</h2>
        <p><b>{personalData.studentId}</b></p>
        <p><b>{personalData.fullName}</b></p>
        <p><small><b>George Brown College, Toronto</b></small></p>
      </main>
    </div>
  );
}

export default App;
