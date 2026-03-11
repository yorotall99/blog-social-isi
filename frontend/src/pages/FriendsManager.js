import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FriendsManager = () => {
  const [friendName, setFriendName] = useState('');
  const [allRelations, setAllRelations] = useState([]);
  const currentUser = localStorage.getItem('user');

  const fetchRelations = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:5000/api/friends/${currentUser}`);
      setAllRelations(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des relations", error);
    }
  };

  const handleSendInvite = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:5000/api/friends/request', {
        sender: currentUser,
        receiver: friendName
      });
      setFriendName('');
      fetchRelations();
      alert("Invitation envoyée !");
    } catch (error) {
      alert(error.response?.data?.message || "Utilisateur introuvable");
    }
  };

  const handleConfirm = async (sender) => {
    try {
      await axios.post('http://127.0.0.1:5000/api/friends/confirm', {
        sender: sender,
        receiver: currentUser
      });
      fetchRelations();
    } catch (error) {
      alert("Erreur lors de la confirmation");
    }
  };

  const handleDelete = async (otherUser) => {
    if (window.confirm("Supprimer cet ami ?")) {
      try {
        await axios.post('http://127.0.0.1:5000/api/friends/delete', {
          user1: currentUser,
          user2: otherUser
        });
        fetchRelations();
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  useEffect(() => { fetchRelations(); }, []);

  // Filtrage des données pour l'affichage
  const pendingRequests = allRelations.filter(r => r.receiver_id === currentUser && r.status === 'pending');
  const confirmedFriends = allRelations.filter(r => r.status === 'confirmed');

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4 mb-4 border-0">
        <h3 className="text-primary mb-4">🤝 Gestion des Amis</h3>
        
        {/* Formulaire de recherche et invitation */}
        <form onSubmit={handleSendInvite} className="d-flex mb-4">
          <input 
            className="form-control me-2" 
            placeholder="Nom d'utilisateur exact" 
            value={friendName} 
            onChange={(e) => setFriendName(e.target.value)} 
            required 
          />
          <button type="submit" className="btn btn-primary">Envoyer une invitation</button>
        </form>

        <div className="row">
          {/* Section Demandes Reçues */}
          <div className="col-md-6 border-end">
            <h5 className="text-warning">📩 Invitations en attente</h5>
            <ul className="list-group list-group-flush">
              {pendingRequests.map((req) => (
                <li key={req.id} className="list-group-item d-flex justify-content-between align-items-center bg-light rounded mb-2">
                  <span>@{req.sender_id}</span>
                  <button onClick={() => handleConfirm(req.sender_id)} className="btn btn-success btn-sm">Accepter</button>
                </li>
              ))}
              {pendingRequests.length === 0 && <p className="text-muted small">Aucune demande reçue.</p>}
            </ul>
          </div>

          {/* Section Amis Confirmés */}
          <div className="col-md-6">
            <h5 className="text-success">👥 Mes Amis</h5>
            <ul className="list-group list-group-flush">
              {confirmedFriends.map((f) => {
                const friendDisplayName = f.sender_id === currentUser ? f.receiver_id : f.sender_id;
                return (
                  <li key={f.id} className="list-group-item d-flex justify-content-between align-items-center mb-2">
                    <strong>@{friendDisplayName}</strong>
                    <button onClick={() => handleDelete(friendDisplayName)} className="btn btn-outline-danger btn-sm border-0">🗑️</button>
                  </li>
                );
              })}
              {confirmedFriends.length === 0 && <p className="text-muted small">Vous n'avez pas encore d'amis confirmés.</p>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsManager;