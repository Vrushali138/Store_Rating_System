const express = require("express");
const router = express.Router();

const storeController = require("../controllers/storeController");

router.post("/add", storeController.addStore);

router.get("/with-ratings", storeController.getStoresWithRatings);

router.get("/:id", storeController.getStoreById);

router.get("/:id/ratings", storeController.getRatingsByStore);

module.exports = router;
