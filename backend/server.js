const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

//MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root', 
  database: 'fruitshopdb'
});

db.connect((err) => {
  if (err) {
    console.error('DB not connected:', err);
  } else {
    console.log('DB connected...');
  }
});

//CREATE - Add Product
app.post('/add-product', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !price) return res.status(400).send('Missing fields');
  const sql = 'INSERT INTO products (name, price, description) VALUES (?, ?, ?)';
  db.query(sql, [name, price, description], (err, result) => {
    if (err) return res.status(500).send('DB error');
    res.send('Product added successfully!');
  });
});

// READ - Get All Products
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).send('DB error');
    res.json(results);
  });
});

// UPDATE - Edit Product
app.put('/update-product/:id', (req, res) => {
  const { id } = req.params;
  const { name, price, description } = req.body;
  const sql = 'UPDATE products SET name=?, price=?, description=? WHERE id=?';
  db.query(sql, [name, price, description, id], (err, result) => {
    if (err) return res.status(500).send('Error updating product');
    res.send('Product updated successfully!');
  });
});

//DELETE - Remove Product
app.delete('/delete-product/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM products WHERE id=?';
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).send('Error deleting product');
    res.send('Product deleted successfully!');
  });
});

//Start Server
app.listen(port, () => {
  console.log(` Server running on port ${port}`);
});
