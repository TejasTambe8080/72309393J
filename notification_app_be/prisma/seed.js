/**
 * Seed Database Script
 * Creates sample data for testing
 */

const { PrismaClient } = require('@prisma/client');
const logger = require('../src/utils/logger');

const prisma = new PrismaClient();

async function seedDatabase() {
  try {
    logger.info('Starting database seeding...');

    // Clear existing data
    await prisma.notification.deleteMany({});
    await prisma.student.deleteMany({});

    // Create students
    const student1 = await prisma.student.create({
      data: {
        rollNo: 'CS2021001',
        email: 'student1@example.com',
        name: 'Raj Kumar',
      },
    });

    const student2 = await prisma.student.create({
      data: {
        rollNo: 'CS2021002',
        email: 'student2@example.com',
        name: 'Priya Singh',
      },
    });

    const student3 = await prisma.student.create({
      data: {
        rollNo: 'CS2021003',
        email: 'student3@example.com',
        name: 'Amit Patel',
      },
    });

    logger.info('Created 3 students successfully.');

    // Create notifications
    const notifications = await prisma.notification.createMany({
      data: [
        {
          studentId: student1.id,
          type: 'PLACEMENT',
          title: 'Campus Drive - Google',
          message: 'You have been shortlisted for Google campus drive',
          priority: 2,
          isRead: false,
        },
        {
          studentId: student1.id,
          type: 'RESULT',
          title: 'Semester Results Published',
          message: 'Your final semester results are now available',
          priority: 1,
          isRead: true,
        },
        {
          studentId: student1.id,
          type: 'EVENT',
          title: 'Hackathon 2026',
          message: 'Annual coding hackathon starts on May 25th',
          priority: 0,
          isRead: false,
        },
        {
          studentId: student2.id,
          type: 'PLACEMENT',
          title: 'Interview Schedule',
          message: 'Your interview with Microsoft is scheduled for May 20th',
          priority: 2,
          isRead: false,
        },
        {
          studentId: student2.id,
          type: 'EVENT',
          title: 'Tech Workshop',
          message: 'Join us for AI/ML workshop this weekend',
          priority: 1,
          isRead: false,
        },
      ],
    });

    logger.info(`Created ${notifications.count} notifications`);
    logger.info('Database seeding completed successfully!');
  } catch (error) {
    logger.error(error, 'Error seeding database');
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run seed
seedDatabase();
