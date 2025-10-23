const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // ton mot de passe
  database: 'nom_de_ta_base'
});

db.connect(err => {
  if (err) throw err;
  console.log('Connecté à MySQL');
});

module.exports = db;
