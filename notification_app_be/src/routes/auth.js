/**
 * Auth Routes
 * Handles user login and student lookup for development/testing
 */

const express = require('express');
const router = express.Router();
const { generateToken } = require('../middleware/auth');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { rollNo } = req.body;
    if (!rollNo) {
      return res.status(400).json({ success: false, error: 'Roll number is required' });
    }

    const student = await prisma.student.findUnique({
      where: { rollNo },
    });

    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }

    const token = generateToken(student.id);

    res.json({
      success: true,
      token,
      student: {
        id: student.id,
        rollNo: student.rollNo,
        email: student.email,
        name: student.name,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/auth/students
router.get('/students', async (req, res) => {
  try {
    const students = await prisma.student.findMany();
    res.json({ success: true, students });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
