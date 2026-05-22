import { connectDB } from './src/integrations/mongodb/connection';
import User from './src/integrations/mongodb/models/User';
import bcrypt from 'bcryptjs';

async function testPassword() {
  try {
    await connectDB();
    console.log('🔍 Testing password hashing...\n');

    const user = await User.findOne({ username: 'Rahul.S' });
    
    if (!user) {
      console.log('❌ User not found!');
      process.exit(1);
    }

    console.log(`✅ User found: ${user.name}`);
    console.log(`📝 Username: ${user.username}`);
    console.log(`🔐 Password hash: ${user.password.substring(0, 20)}...`);
    
    // Test password comparison
    const testPassword = 'password123';
    console.log(`\n🧪 Testing password: "${testPassword}"`);
    
    const isMatch = await user.comparePassword(testPassword);
    console.log(`✅ Password matches: ${isMatch}`);
    
    // Test with wrong password
    console.log(`\n🧪 Testing wrong password: "wrongpassword"`);
    const isWrongMatch = await user.comparePassword('wrongpassword');
    console.log(`❌ Wrong password matches: ${isWrongMatch}`);
    
    console.log('\n📊 Password verification complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testPassword();
