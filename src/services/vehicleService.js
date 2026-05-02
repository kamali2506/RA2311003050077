const repo = require("../repositories/vehicleRepository");

exports.getAllVehicles = async () => repo.findAll();

exports.createVehicle = async (data) => repo.create(data);