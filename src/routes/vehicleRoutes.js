const express = require("express");
const router = express.Router();
const controller = require("../controllers/vehicleController");

router.get("/", controller.getVehicles);

router.post("/", controller.createVehicle);

router.put("/:id", controller.updateVehicle);

router.delete("/:id", controller.deleteVehicle);

module.exports = router;