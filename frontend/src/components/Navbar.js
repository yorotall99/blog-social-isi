import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem('user'); // On vérifie si un utilisateur est connecté

  const handleLogout = () => {
    localStorage.removeItem('user');
    alert("Déconnexion réussie");
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🚀 DSIA Blog</Link>
        
        <div className="d-flex">
          {user ? (
            <>
              <span className="navbar-text me-3 text-white">
                Bienvenue, <strong>{user}</strong>
              </span>
              <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
                Déconnexion
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-outline-light btn-sm">Connexion</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;