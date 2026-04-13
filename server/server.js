const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Student = require('./models/Student');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});

app.post('/api/students/add', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const student = new Student({ name, email, phone, password });
    const savedStudent = await student.save();

    res.status(201).json({
      message: 'Student saved successfully',
      student: savedStudent
    });
  } catch (error) {
    res.status(500).json({
      message: 'Something went wrong',
      error: error.message
    });
  }
});

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);

    } catch (error) {
    res.status(500).json({
      message: 'Something went wrong',
      error: error.message
    });
  }
});

app.get('/api/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id).select('-password');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ student });
  } catch (error) {
    res.status(500).json({
      message: 'Something went wrong',
      error: error.message
    });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
        return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({
      message: 'Something went wrong', 
        error: error.message
        });
    }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, password } = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
        id,
        { name, email, phone, password },
        { new: true }
    );  
    if (!updatedStudent) {
        return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json({
        message: 'Student updated successfully',
        student: updatedStudent
    });

    } catch (error) {
    res.status(500).json({
      message: 'Something went wrong',
        error: error.message
        });
    }
});

app.patch('/api/students/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { enabled } = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { enabled },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({
      message: 'Student status updated successfully',
      student: updatedStudent
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update student status',
      error: error.message
    });
  }
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
  }
}

startServer();
