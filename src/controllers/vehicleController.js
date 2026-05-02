const service = require("../services/vehicleService");
const Log = require("../../../logging_middleware/logger");


exports.getVehicles = async (req, res, next) => {
  try {
    await Log("backend", "info", "controller", "Fetching all vehicles");

    const vehicles = await service.getAllVehicles();

    res.status(200).json({
      success: true,
      data: vehicles
    });

  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    next(err); // send to error middleware
  }
};

exports.createVehicle = async (req, res, next) => {
  try {
    await Log("backend", "info", "controller", "Creating new vehicle");

    const vehicle = await service.createVehicle(req.body);

    res.status(201).json({
      success: true,
      data: vehicle
    });

  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    next(err);
  }
};

exports.updateVehicle = async (req, res, next) => {
  try {
    await Log("backend", "warn", "controller", "Updating vehicle");

    const updated = await service.updateVehicle(req.params.id, req.body);

    res.status(200).json({
      success: true,
      data: updated
    });

  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    next(err);
  }
};

exports.deleteVehicle = async (req, res, next) => {
  try {
    await Log("backend", "warn", "controller", "Deleting vehicle");

    await service.deleteVehicle(req.params.id);

    res.status(200).json({
      success: true,
      message: "Vehicle deleted"
    });

  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    next(err);
  }
};