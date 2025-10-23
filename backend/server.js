const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db'); 
const PORT = 3000

const artisansRoutes = require('./routes/artisans');
app.use(cors());
app.use('/routes/artisans', require('./routes/artisans'));

app.listen(3000, () => console.log('Serveur backend sur le port 3000'));
