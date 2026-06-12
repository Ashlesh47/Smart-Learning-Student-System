const Test = require("../models/Test");

exports.createTest = async (req, res) => {
  try {
    const test = await Test.create({
      ...req.body,
      trainer: req.user.id
    });

    res.status(201).json(test);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to create test" });
  }
};

exports.getTests = async (req, res) => {
  try {
    const filter = req.user.role === "trainer"
      ? { trainer: req.user.id }
      : {};

    const tests = await Test.find(filter)
      .populate("course", "title")
      .populate("trainer", "name email")
      .populate("assignedStudents", "name email")
      .sort({ createdAt: -1 });

    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load tests" });
  }
};

exports.deleteTest = async (req, res) => {
  try {
    const test = await Test.findOneAndDelete({
      _id: req.params.id,
      trainer: req.user.id
    });

    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    res.json({ message: "Test deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to delete test" });
  }
};
