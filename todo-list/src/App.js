import React from 'react';
import './App.css';
import TopNav from './components/topNavbar/topNav';
import Landing from './pages/landing page/landing_page';
import Features from './pages/features/features';
import { BrowserRouter as Router, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <TopNav/>
        <div className="content">
        <Landing />
        <Features />
      </div>
      </div>
    </Router>
  );
}

export default App;
