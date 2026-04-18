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