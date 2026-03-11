import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; 

const Login = () => {
  const navigate = useNavigate(); 
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Tentative de connexion :", credentials);

    try {
      // Appel au Web Service Flask sur le port 5000
      const response = await axios.post('http://127.0.0.1:5000/api/login', credentials);
      
      // --- ÉTAPE CRUCIALE POUR TON M1 DSIA ---
      // On enregistre le nom de l'utilisateur dans le navigateur
      // C'est ce qui permettra à ArticleForm de ne plus afficher "yoro2026" par défaut
      localStorage.setItem('user', response.data.user);
      
      alert("Succès : " + response.data.message);
      
      // Redirection vers le Dashboard
      navigate('/'); 
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Erreur de connexion au serveur";
      alert(errorMsg);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white text-center py-3">
              <h3 className="mb-0">Connexion</h3>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Nom d'utilisateur</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="username" 
                    placeholder="Votre pseudo" 
                    onChange={handleChange} 
                    required 
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold">Mot de passe</label>
                  <input 
                    type="password" 
                    className="form-control" 
                    name="password" 
                    placeholder="********" 
                    onChange={handleChange} 
                    required 
                  />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Se connecter
                  </button>
                </div>
              </form>
            </div>
            <div className="card-footer text-center py-3">
              <span className="text-muted">Pas encore de compte ? </span>
              <Link to="/register" className="text-decoration-none">S'inscrire ici</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;