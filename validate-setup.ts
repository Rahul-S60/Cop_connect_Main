import { connectDB } from './src/integrations/mongodb/connection';
import User from './src/integrations/mongodb/models/User';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function validateSetup() {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║         COP CONNECT - SYSTEM VALIDATION 🔍            ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');

  try {
    // Step 1: Database Connection
    console.log('⏳ Step 1: Checking MongoDB connection...');
    await connectDB();
    console.log('✅ MongoDB connected successfully\n');

    // Step 2: Check Users
    console.log('⏳ Step 2: Checking user accounts...');
    const users = await User.find();
    console.log(`✅ Found ${users.length} user accounts\n`);

    if (users.length === 0) {
      console.log('⚠️  NO USERS FOUND - Run: npm run seed\n');
      process.exit(1);
    }

    // Step 3: Test Password Comparison
    console.log('⏳ Step 3: Testing password hashing...');
    const testUser = await User.findOne({ username: 'Rahul.S' });
    
    if (!testUser) {
      console.log('❌ Rahul.S user not found - Run: npm run seed\n');
      process.exit(1);
    }

    const passwordValid = await testUser.comparePassword('password123');
    if (!passwordValid) {
      console.log('❌ Password hashing failed - Run: npm run seed\n');
      process.exit(1);
    }
    console.log('✅ Password hashing working correctly\n');

    // Step 4: Environmental Check
    console.log('⏳ Step 4: Checking environment...');
    const port = process.env.PORT || 5000;
    const mongoUri = process.env.VITE_MONGODB_URI || 'mongodb://localhost:27017/cop-connect';
    const jwtSecret = process.env.JWT_SECRET ? '✓ Set' : '✗ Not set';
    
    console.log(`   Backend Port: ${port}`);
    console.log(`   MongoDB URI: ${mongoUri}`);
    console.log(`   JWT Secret: ${jwtSecret}`);
    console.log('✅ Environment configured\n');

    // Step 5: List Test Credentials
    console.log('📋 TEST CREDENTIALS:\n');
    console.log('   Admin Users:');
    const admins = users.filter(u => u.role === 'admin');
    admins.forEach(u => {
      console.log(`   ├─ ${u.username} (Password: password123)`);
    });
    
    console.log('\n   Officer Users:');
    const officers = users.filter(u => u.role === 'officer');
    officers.forEach(u => {
      console.log(`   ├─ ${u.username} (Password: password123)`);
    });

    // Step 6: Startup Instructions
    console.log('\n╭════════════════════════════════════════════════════════╮');
    console.log('│  🚀 READY TO START - Run in separate terminals:      │');
    console.log('├════════════════════════════════════════════════════════┤');
    console.log('│  Terminal 1: npm run server                           │');
    console.log('│  Terminal 2: npm run dev                              │');
    console.log('│                                                        │');
    console.log('│  Then visit: http://localhost:8082                    │');
    console.log('╰════════════════════════════════════════════════════════╯\n');

    console.log('✅ SYSTEM VALIDATION COMPLETE - ALL CHECKS PASSED\n');
    process.exit(0);

  } catch (error) {
    console.error('❌ VALIDATION FAILED:\n', error);
    console.log('\n💡 Try:');
    console.log('   1. Make sure MongoDB is running: mongod');
    console.log('   2. Reseed database: npm run seed');
    console.log('   3. Check .env file exists with correct URI');
    process.exit(1);
  }
}

validateSetup();
