from flask import Flask, request, jsonify, send_from_directory, redirect
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

# Use a writable path for the database on cloud platforms
DB_DIR = os.environ.get('DB_DIR', '.')
DB_FILE = os.path.join(DB_DIR, 'expenses.db')

def init_db():
    os.makedirs(DB_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT NOT NULL,
            amount REAL NOT NULL,
            category TEXT NOT NULL,
            date TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

# ─── SERVE STATIC FILES ───────────────────────────
@app.route('/')
def index():
    return send_from_directory('.', 'login.html')

@app.route('/index.html')
def dashboard():
    return send_from_directory('.', 'index.html')

@app.route('/login.html')
def login():
    return send_from_directory('.', 'login.html')

@app.route('/health')
def health():
    """Health check endpoint for Render / monitoring."""
    return jsonify({'status': 'ok'}), 200

@app.route('/<path:path>')
def serve_static(path):
    if os.path.exists(path):
        return send_from_directory('.', path)
    return "Not Found", 404

# ─── API (kept for optional backend use) ─────────
@app.route('/api/transactions', methods=['GET'])
def get_transactions():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM transactions ORDER BY date DESC')
    rows = cursor.fetchall()
    conn.close()
    transactions = [{'id': r[0], 'text': r[1], 'amount': r[2], 'category': r[3], 'date': r[4]} for r in rows]
    return jsonify(transactions)

@app.route('/api/transactions', methods=['POST'])
def add_transaction():
    data = request.json
    text = data.get('text')
    amount = data.get('amount')
    category = data.get('category')
    date = data.get('date')
    if not text or amount is None or not category or not date:
        return jsonify({'error': 'Missing fields'}), 400
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('INSERT INTO transactions (text, amount, category, date) VALUES (?, ?, ?, ?)',
                   (text, amount, category, date))
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({'id': new_id, 'text': text, 'amount': amount, 'category': category, 'date': date}), 201

@app.route('/api/transactions/<int:transaction_id>', methods=['DELETE'])
def delete_transaction(transaction_id):
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('DELETE FROM transactions WHERE id = ?', (transaction_id,))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Transaction deleted'}), 200

@app.route('/api/transactions/<int:transaction_id>', methods=['PUT'])
def update_transaction(transaction_id):
    data = request.json
    text = data.get('text')
    amount = data.get('amount')
    category = data.get('category')
    date = data.get('date')
    if not text or amount is None or not category or not date:
        return jsonify({'error': 'Missing fields'}), 400
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('UPDATE transactions SET text=?, amount=?, category=?, date=? WHERE id=?',
                   (text, amount, category, date, transaction_id))
    conn.commit()
    conn.close()
    return jsonify({'id': transaction_id, 'text': text, 'amount': amount, 'category': category, 'date': date}), 200

if __name__ == '__main__':
    init_db()
    port = int(os.environ.get('PORT', 5000))
    print(f"\n✅  SpendWise running at http://localhost:{port}")
    print(f"   Open your browser and go to:  http://localhost:{port}\n")
    app.run(host='0.0.0.0', debug=False, port=port)
