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
    
    // Get all officers with assigned locations
    const officers = await User.find({ role: 'officer' });
    
    console.log(`👮 Officers with Location Status:\n`);
    console.log('═══════════════════════════════════════════════════════\n');
    
    officers.forEach(officer => {
      const hasLocation = !!officer.assignedLocation;
      const locationStatus = hasLocation ? '✅ HAS LOCATION' : '❌ NO LOCATION';
      
      console.log(`👤 ${officer.name}`);
      console.log(`   Username: ${officer.username}`);
      console.log(`   Badge ID: ${officer.badgeId}`);
      console.log(`   Status: ${locationStatus}`);
      
      if (hasLocation) {
        console.log(`   📍 Location Name: ${officer.assignedLocation.name}`);
        console.log(`   📍 Latitude: ${officer.assignedLocation.latitude}`);
        console.log(`   📍 Longitude: ${officer.assignedLocation.longitude}`);
        console.log(`   📍 Radius: ${officer.assignedLocation.radiusMeters}m`);
      }
      
      console.log('---------------------------------------------------\n');
    });
    
    console.log('═══════════════════════════════════════════════════════\n');
    
    const withLocation = officers.filter(o => !!o.assignedLocation).length;
    console.log(`Summary: ${withLocation}/${officers.length} officers have assigned locations\n`);
    
    await mongoose.connection.close();
    console.log('Connection closed.');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err.message);
    process.exit(1);
  });
