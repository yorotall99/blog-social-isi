import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Importation de vos pages et composants
import Register from './pages/Register';
import Login from './pages/Login';
import FriendsManager from './pages/FriendsManager';
import ArticleForm from './components/ArticleForm';
import Dashboard from './pages/Dashboard';
import Footer from './components/Footer';

function App() {
  // On récupère l'utilisateur pour adapter la barre de navigation
  const user = localStorage.getItem('user');

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login'; // Redirection propre
  };

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Barre de navigation Professionnelle */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow-sm">
          <div className="container">
            <Link className="navbar-brand fw-bold text-info" to="/">BLOG ISI</Link>
            
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Accueil</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/friends">Amis</Link>
                </li>
              </ul>
              
              <div className="d-flex align-items-center">
                {user ? (
                  <>
                    <span className="text-light me-3 small">Connecté : <strong>{user}</strong></span>
                    <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">Déconnexion</button>
                  </>
                ) : (
                  <>
                    <Link className="nav-link text-light me-3" to="/login">Connexion</Link>
                    <Link className="btn btn-outline-info" to="/register">Inscription</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Contenu principal */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/friends" element={<FriendsManager />} />
            <Route path="/create-article" element={<ArticleForm />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;