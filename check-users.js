import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cop-connect';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('\n✅ Connected to MongoDB\n');
    
    // Get User schema
    const userSchema = new mongoose.Schema({}, { strict: false });
    const User = mongoose.model('User', userSchema, 'users');
    
    // Get all users
    const users = await User.find({});
    
    console.log(`📊 Total Users: ${users.length}\n`);
    console.log('═══════════════════════════════════════════════════════\n');
    
    users.forEach(user => {
      console.log(`👤 Name: ${user.name}`);
      console.log(`   Username: ${user.username}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Badge ID: ${user.badgeId || 'N/A'}`);
      console.log(`   Station: ${user.station}`);
      console.log(`   Contact: ${user.contact}`);
      console.log(`   Status: ${user.status}`);
      console.log(`   Created: ${user.createdAt || 'N/A'}`);
      console.log('---------------------------------------------------\n');
    });
    
    console.log('═══════════════════════════════════════════════════════\n');
    
    await mongoose.connection.close();
    console.log('Connection closed.');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err.message);
    process.exit(1);
  });
