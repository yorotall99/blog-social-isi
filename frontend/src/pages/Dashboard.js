import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ArticleForm from '../components/ArticleForm';

const Dashboard = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const currentUser = localStorage.getItem('user'); 
      const url = currentUser 
        ? `http://127.0.0.1:5000/api/articles/${currentUser}` 
        : `http://127.0.0.1:5000/api/articles`;

      const response = await axios.get(url);
      setArticles(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Erreur lors de la récupération", error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cet article définitivement ?")) {
      try {
        await axios.delete(`http://127.0.0.1:5000/api/articles/${id}`);
        fetchArticles(); 
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <h2 className="text-dark fw-bold">Mon Blog Social</h2>
        <button onClick={handleLogout} className="btn btn-outline-danger btn-sm shadow-sm">
          Déconnexion
        </button>
      </div>

      <div className="row">
        <div className="col-md-4">
          <ArticleForm onArticlePublished={fetchArticles} />
        </div>

        <div className="col-md-8">
          <h4 className="mb-4 text-secondary">Fil d'actualité</h4>
          
          {loading ? (
            <div className="text-center mt-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="mt-2 text-muted">Chargement de vos articles...</p>
            </div>
          ) : articles.length > 0 ? (
            articles.map((art) => (
              <div className="card shadow-sm mb-4 border-0" key={art.id}>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h4 className="card-title text-primary mb-1">{art.title}</h4>
                      <span className={`badge ${art.privacy === 'public' ? 'bg-light text-dark border' : 'bg-warning text-dark'} mb-2`}>
                        {art.privacy === 'public' ? '🌍 Public' : '🔒 Privé'}
                      </span>
                    </div>
                    <button onClick={() => handleDelete(art.id)} className="btn btn-light btn-sm text-danger border-0">
                      🗑️
                    </button>
                  </div>
                  
                  {/* AFFICHAGE DE L'AUTEUR ET DE LA DATE */}
                  <h6 className="card-subtitle mb-3 text-muted">
                    Par <strong>@{art.author}</strong> • <small>{new Date(art.created_at).toLocaleString('fr-FR')}</small>
                  </h6>

                  <p className="card-text text-secondary" style={{ whiteSpace: 'pre-wrap' }}>
                    {art.content}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="alert alert-info border-0 shadow-sm">
              Aucun article disponible. Soyez le premier à publier !
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;