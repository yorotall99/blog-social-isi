import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    # Table des Utilisateurs
    conn.execute('''CREATE TABLE IF NOT EXISTS users 
                    (id INTEGER PRIMARY KEY AUTOINCREMENT, fullname TEXT, username TEXT UNIQUE, password TEXT)''')
    
    # Table des Articles
    conn.execute('''CREATE TABLE IF NOT EXISTS articles 
                    (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, content TEXT, author TEXT, 
                     privacy TEXT DEFAULT 'public', created_at DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    
    # Nouvelle Table des Amis avec STATUT (Invitations)
    conn.execute('''CREATE TABLE IF NOT EXISTS friends 
                    (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                     sender_id TEXT NOT NULL, 
                     receiver_id TEXT NOT NULL,
                     status TEXT DEFAULT 'pending', -- 'pending' (en attente) ou 'confirmed' (confirmé)
                     UNIQUE(sender_id, receiver_id))''')
    conn.commit()
    conn.close()

init_db()

# --- ROUTES UTILISATEURS ---

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE username = ? AND password = ?',
                        (data.get('username'), data.get('password'))).fetchone()
    conn.close()
    if user:
        return jsonify({"message": "Connexion réussie !", "user": user['username']}), 200
    return jsonify({"message": "Identifiants incorrects"}), 401

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    try:
        conn = get_db_connection()
        conn.execute('INSERT INTO users (fullname, username, password) VALUES (?, ?, ?)',
                     (data.get('fullname'), data.get('username'), data.get('password')))
        conn.commit()
        conn.close()
        return jsonify({"message": "Inscription réussie !"}), 201
    except sqlite3.IntegrityError:
        return jsonify({"message": "Ce nom d'utilisateur existe déjà"}), 400

# --- ROUTES AMIS (GESTION DES INVITATIONS) ---

@app.route('/api/friends/request', methods=['POST'])
def send_friend_request():
    data = request.get_json()
    try:
        conn = get_db_connection()
        conn.execute('INSERT INTO friends (sender_id, receiver_id, status) VALUES (?, ?, "pending")', 
                     (data.get('sender'), data.get('receiver')))
        conn.commit()
        conn.close()
        return jsonify({"message": "Demande d'invitation envoyée !"}), 201
    except sqlite3.IntegrityError:
        return jsonify({"message": "Demande déjà existante"}), 400

@app.route('/api/friends/confirm', methods=['POST'])
def confirm_friend():
    data = request.get_json()
    conn = get_db_connection()
    conn.execute('UPDATE friends SET status = "confirmed" WHERE sender_id = ? AND receiver_id = ?', 
                 (data.get('sender'), data.get('receiver')))
    conn.commit()
    conn.close()
    return jsonify({"message": "Ami confirmé !"}), 200

@app.route('/api/friends/<username>', methods=['GET'])
def list_friends(username):
    conn = get_db_connection()
    # On récupère les relations où l'utilisateur est soit l'expéditeur soit le destinataire
    friends = conn.execute('''SELECT * FROM friends WHERE (sender_id = ? OR receiver_id = ?)''', 
                           (username, username)).fetchall()
    conn.close()
    return jsonify([dict(row) for row in friends]), 200

@app.route('/api/friends/delete', methods=['POST'])
def delete_friend():
    data = request.get_json()
    conn = get_db_connection()
    conn.execute('''DELETE FROM friends WHERE (sender_id = ? AND receiver_id = ?) 
                    OR (sender_id = ? AND receiver_id = ?)''', 
                 (data.get('user1'), data.get('user2'), data.get('user2'), data.get('user1')))
    conn.commit()
    conn.close()
    return jsonify({"message": "Ami supprimé"}), 200

# --- ROUTES ARTICLES ---

@app.route('/api/articles', methods=['POST'])
def create_article():
    data = request.get_json()
    conn = get_db_connection()
    conn.execute('INSERT INTO articles (title, content, author, privacy) VALUES (?, ?, ?, ?)',
                 (data.get('title'), data.get('content'), data.get('author'), data.get('privacy', 'public')))
    conn.commit()
    conn.close()
    return jsonify({"message": "Article publié !"}), 201

@app.route('/api/articles', methods=['GET'])
@app.route('/api/articles/<username>', methods=['GET'])
def get_all_articles(username=None):
    conn = get_db_connection()
    if username:
        query = 'SELECT * FROM articles WHERE privacy = "public" OR author = ? ORDER BY created_at DESC'
        articles = conn.execute(query, (username,)).fetchall()
    else:
        articles = conn.execute('SELECT * FROM articles WHERE privacy = "public" ORDER BY created_at DESC').fetchall()
    conn.close()
    return jsonify([dict(row) for row in articles]), 200

@app.route('/api/articles/<int:article_id>', methods=['DELETE'])
def delete_article(article_id):
    conn = get_db_connection()
    conn.execute('DELETE FROM articles WHERE id = ?', (article_id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Supprimé avec succès"}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)