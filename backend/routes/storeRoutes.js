const express = require("express");
const router = express.Router();

const { addStore } = require("../controllers/storeController");

router.post("/add", addStore);
router.get("/with-ratings", getStoresWithRatings);
router.get("/:id", storeController.getStoreById);
router.get("/with-ratings", storeController.getStoresWithRatings);;
router.post("/create", storeController.createStore);
router.get("/:id/ratings", storeController.getRatingsByStore);
module.exports = router;

