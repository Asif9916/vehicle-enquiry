const express = require('express');
const bodyParser = require('body-parser');
const mariadb = require('mariadb');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

const pool = mariadb.createPool({
  host: 'localhost',
  port: 3309,
  user: 'root',
  password: '*****', // change password
  database: 'vehicles_db'
});

app.post('/enquiry', async (req, res) => {
  console.log("DATA:", req.body);

  const { name, email, phone, vehicle, budget, message } = req.body;

  try {
    const conn = await pool.getConnection();
    await conn.query(
      'INSERT INTO enquiries (name, email, phone, vehicle, budget, message) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, phone, vehicle, budget, message]
    );
    conn.release();

    res.send('✅ Enquiry saved successfully!');
  } catch (err) {
    console.error(err);
    res.status(500).send('❌ Error saving enquiry');
  }
});

app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});