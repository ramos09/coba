import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import BugList from './BugList';
import BugForm from './BugForm';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Daftar Bug</Link> | <Link to="/add">Tambah Bug</Link>
      </nav>
      <Routes>
        <Route path="/" element={<BugList />} />
        <Route path="/add" element={<BugForm />} />
      </Routes>
    </Router>
  );
}

export default App;
