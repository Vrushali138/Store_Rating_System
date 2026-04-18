const db = require("../config/db");

exports.submitRating = (req, res) => {
  const { user_id, store_id, rating } = req.body;

  if (!user_id || !store_id || !rating) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const sql =
    "INSERT INTO ratings (user_id, store_id, rating) VALUES (?,?,?)";

  db.query(sql, [user_id, store_id, rating], (err, result) => {
    if (err) {

      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
          message: "You already rated this store"
        });
      }

      return res.status(500).json(err);
    }

    res.json({
      message: "Rating submitted successfully"
    });
  });
};