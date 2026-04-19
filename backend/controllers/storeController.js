const db = require("../config/db");

exports.addStore = (req, res) => {

  const { name, address, owner_id } = req.body;

  const sql = "INSERT INTO stores (name,address,owner_id) VALUES (?,?,?)";

  db.query(sql, [name, address, owner_id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Store added successfully"
    });

  });

};


exports.getStoresWithRatings = (req, res) => {

  const sql = `
    SELECT 
      s.id,
      s.name,
      AVG(r.rating) AS average_rating,
      COUNT(r.rating) AS total_ratings
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    GROUP BY s.id
  `;

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};


exports.getStoreById = (req, res) => {

  const { id } = req.params;

  const sql = `
    SELECT 
      s.id,
      s.name,
      AVG(r.rating) AS average_rating,
      COUNT(r.rating) AS total_ratings
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    WHERE s.id = ?
    GROUP BY s.id
  `;

  db.query(sql, [id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result[0]);

  });

};


exports.createStore = (req, res) => {

  const { name } = req.body;

  const sql = "INSERT INTO stores (name) VALUES (?)";

  db.query(sql, [name], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Store created successfully"
    });

  });

};


exports.getRatingsByStore = (req, res) => {

  const { id } = req.params;

  const sql = "SELECT user_id, rating FROM ratings WHERE store_id = ?";

  db.query(sql, [id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};