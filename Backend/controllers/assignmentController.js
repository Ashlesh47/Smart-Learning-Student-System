const Assignment = require("../models/Assignment");

exports.createAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.create(req.body);
    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to create assignment" });
  }
};

exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate({
        path: "course",
        select: "title trainer",
        populate: { path: "trainer", select: "name email" }
      })
      .populate("submissions.student", "name email")
      .sort({ _id: -1 });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load assignments" });
  }
};

exports.submitAssignment = async (req, res) => {

  const assignment = await Assignment.findById(
    req.params.id
  );

  assignment.submissions.push({
    student: req.user.id,
    file: req.body.file
  });

  await assignment.save();

  res.json({
    message: "Submitted"
  });
};

exports.evaluateAssignment = async (req, res) => {

  const assignment = await Assignment.findById(
    req.params.id
  );

  const submission =
    assignment.submissions.id(req.params.subId);

  submission.marks = req.body.marks;

  await assignment.save();

  res.json({
    message: "Marks Updated"
  });
};