const Equipment = require("../models/Equipment");

exports.getAll = async (req, res) => {
  const data = await Equipment.find().sort({ createdAt: -1 });
  res.json(data);
};

exports.create = async (req, res) => {
  const equipment = await Equipment.create(req.body);
  res.status(201).json(equipment);
};

exports.update = async (req, res) => {
  const updated = await Equipment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

exports.remove = async (req, res) => {
  await Equipment.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};
