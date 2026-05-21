import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing users (optional - comment out if you want to keep existing data)
    // await User.deleteMany({});
    // console.log('Cleared existing users');

    // Create demo users
    const demoUsers = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
      },
      {
        name: 'Regular User',
        email: 'user@example.com',
        password: 'password123',
        role: 'user',
      },
    ];

    // Insert users (password will be hashed by the User model pre-save hook)
    for (const userData of demoUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });
      
      if (!existingUser) {
        const user = new User({
          name: userData.name,
          email: userData.email,
          password: userData.password, // Pass plain password, let model hash it
          role: userData.role,
        });

        await user.save();
        console.log(`Created ${userData.role} user: ${userData.email}`);
      } else {
        console.log(`User ${userData.email} already exists, skipping...`);
      }
    }

    console.log('Database seeding completed successfully!');
    console.log('\nDemo Credentials:');
    console.log('Admin: admin@example.com / password123');
    console.log('User: user@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
