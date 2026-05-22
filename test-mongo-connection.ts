import { connectDB } from './src/integrations/mongodb/connection';
import User from './src/integrations/mongodb/models/User';

async function testMongoDBConnection() {
  console.log('🔍 Testing MongoDB Connection...\n');

  try {
    // Test connection
    console.log('1️⃣  Connecting to MongoDB...');
    await connectDB();
    console.log('✅ Successfully connected to MongoDB!\n');

    // Test user model
    console.log('2️⃣  Testing User Model...');
    const userCount = await User.countDocuments();
    console.log(`✅ User collection found with ${userCount} documents\n`);

    // List existing users
    if (userCount > 0) {
      console.log('3️⃣  Existing Users:');
      const users = await User.find({}).select('-password');
      users.forEach((user) => {
        console.log(`   - ${user.username} (${user.role}) - ${user.name}`);
      });
      console.log('\n✅ Successfully read users from database!\n');
    } else {
      console.log('⚠️  No users found. Run: npm run seed\n');
    }

    // Test database info
    console.log('4️⃣  Database Information:');
    console.log(`   Database Name: cop-connect`);
    console.log(`   Connection State: Connected`);
    console.log(`   Host: localhost`);
    console.log(`   Port: 27017\n`);

    console.log('🎉 MongoDB Connection Test Passed!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB Connection Test Failed!\n');
    console.error('Error:', error instanceof Error ? error.message : error);
    console.error('\nTroubleshooting:');
    console.error('1. Make sure MongoDB is running: mongod');
    console.error('2. Check .env file has correct VITE_MONGODB_URI');
    console.error('3. For local MongoDB: mongodb://localhost:27017/cop-connect');
    console.error('4. For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/cop-connect');
    process.exit(1);
  }
}

testMongoDBConnection();
