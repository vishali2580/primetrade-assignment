const Task = require('../models/Task');

// @desc    Get all tasks for the logged-in user
// @route   GET /api/v1/tasks
exports.getTasks = async (req, res) => {
  try {
    // Only fetch tasks belonging to the user attached by the 'protect' middleware
    const tasks = await Task.find({ user: req.user.id });
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new task
// @route   POST /api/v1/tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    
    const task = await Task.create({
      title,
      description,
      user: req.user.id // Automatically link to the logged-in user
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a task
// @route   PUT /api/v1/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Ensure the task belongs to the user
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to update this task' });
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /api/v1/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to delete this task' });
    }

    await task.deleteOne();
    res.status(200).json({ success: true, message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};