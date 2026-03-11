import React, { useState } from 'react';
import axios from 'axios';

const ArticleForm = ({ onArticlePublished }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState('public');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Récupère dynamiquement l'utilisateur stocké lors du Login
    const loggedInUser = localStorage.getItem('user') || 'Anonyme';

    try {
      const newArticle = {
        title,
        content,
        author: loggedInUser, // Remplace "yoro2026" par l'utilisateur réel
        privacy: privacy
      };

      // Envoi vers le serveur Flask
      await axios.post('http://127.0.0.1:5000/api/articles', newArticle);
      
      // Réinitialisation du formulaire
      setTitle('');
      setContent('');
      setPrivacy('public');
      
      // Rafraîchissement automatique du Dashboard
      if (onArticlePublished) onArticlePublished();
      
      alert(`Article publié par ${loggedInUser} !`);
    } catch (error) {
      alert("Erreur lors de la publication");
    }
  };

  return (
    <div className="card p-4 shadow border-0 mb-4">
      <h5 className="mb-3 text-primary">Exprimer-vous</h5>
      <form onSubmit={handleSubmit}>
        <input 
          className="form-control mb-3" 
          placeholder="Titre de votre article" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        <textarea 
          className="form-control mb-3" 
          rows="3" 
          placeholder="Quoi de neuf aujourd'hui ?" 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          required 
        />
        
        <div className="mb-3">
          <label className="form-label small fw-bold text-muted">Qui peut voir ceci ?</label>
          <select 
            className="form-select" 
            value={privacy} 
            onChange={(e) => setPrivacy(e.target.value)}
          >
            <option value="public">🌍 Tout le monde (Public)</option>
            <option value="private">🔒 Moi uniquement (Privé)</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100 fw-bold">
          Publier
        </button>
      </form>
    </div>
  );
};

export default ArticleForm;