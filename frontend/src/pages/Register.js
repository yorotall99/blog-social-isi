import React, { useState } from 'react';
import axios from 'axios'; // Importation d'Axios

const Register = () => {
  const [user, setUser] = useState({ fullname: '', username: '', password: '' });
  const [message, setMessage] = useState(''); // Pour afficher le retour de Flask

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Appel au Web Service Flask
      const response = await axios.post('http://127.0.0.1:5000/api/register', user);
      
      // Affichage du message de succès venant du backend
      setMessage(response.data.message);
      alert("Inscription réussie pour : " + response.data.user);
    } catch (error) {
      console.error("Erreur lors de l'inscription", error);
      setMessage("Erreur lors de la connexion au serveur.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-header bg-dark text-white text-center py-3">
              <h3 className="mb-0">Créer un compte</h3>
            </div>
            <div className="card-body p-4">
              {message && <div className="alert alert-info">{message}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Nom complet</label>
                  <input type="text" className="form-control" name="fullname" onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-bold">Nom d'utilisateur</label>
                  <input type="text" className="form-control" name="username" onChange={handleChange} required />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-bold">Mot de passe</label>
                  <input type="password" className="form-control" name="password" onChange={handleChange} required />
                </div>
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">S'inscrire</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;