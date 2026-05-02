let vehicles = [];

exports.findAll = async () => vehicles;

exports.create = async (data) => {
  const newVehicle = { id: Date.now().toString(), ...data };
  vehicles.push(newVehicle);
  return newVehicle;
};

exports.update = async (id, data) => {
  const index = vehicles.findIndex(v => v.id == id);
  if (index === -1) throw new Error("Vehicle not found");

  vehicles[index] = { ...vehicles[index], ...data };
  return vehicles[index];
};

exports.remove = async (id) => {
  const index = vehicles.findIndex(v => v.id == id);
  if (index === -1) throw new Error("Vehicle not found");

  vehicles.splice(index, 1);
};