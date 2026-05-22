import { connectDB } from './src/integrations/mongodb/connection';
import User from './src/integrations/mongodb/models/User';
import Case from './src/integrations/mongodb/models/Case';
import Attendance from './src/integrations/mongodb/models/Attendance';
import Salary from './src/integrations/mongodb/models/Salary';
import DutyLocation from './src/integrations/mongodb/models/DutyLocation';
import DutyAssignment from './src/integrations/mongodb/models/DutyAssignment';

async function seedDatabase() {
  try {
    await connectDB();
    console.log('📍 Connected to MongoDB\n');

    // Clear existing data
    console.log('🧹 Clearing existing collections...');
    await User.deleteMany({});
    await Case.deleteMany({});
    await Attendance.deleteMany({});
    await Salary.deleteMany({});
    await DutyLocation.deleteMany({});
    await DutyAssignment.deleteMany({});
    console.log('✅ Collections cleared\n');

    // Create Users
    console.log('👥 Creating users...');
    const adminUsers = [
      {
        username: 'Rahul.S',
        password: 'admin123',
        email: 'rahul@police.gov',
        name: 'Rahul S',
        role: 'admin',
        station: 'Central Police Station',
        contact: '+91 9988776655',
      },
      {
        username: 'Pujari Jayasai',
        password: 'admin123',
        email: 'jayasai@police.gov',
        name: 'Pujari Jayasai',
        role: 'admin',
        station: 'Central Police Station',
        contact: '+91 9988776644',
      },
      {
        username: 'Pavan Kumar S H',
        password: 'admin123',
        email: 'pavan@police.gov',
        name: 'Pavan Kumar S H',
        role: 'admin',
        station: 'Central Police Station',
        contact: '+91 9988776633',
      },
    ];

    const officerUsers = [
      {
        username: 'officer1',
        password: 'password123',
        email: 'officer1@police.gov',
        name: 'Raj Kumar',
        role: 'officer',
        badgeId: 'BD1001',
        rank: 'Police Constable',
        station: 'Central Police Station',
        contact: '+91 9988776622',
      },
      {
        username: 'officer2',
        password: 'password123',
        email: 'officer2@police.gov',
        name: 'Priya Singh',
        role: 'officer',
        badgeId: 'BD1002',
        rank: 'Police Inspector',
        station: 'East Police Station',
        contact: '+91 9988776611',
      },
      {
        username: 'officer3',
        password: 'password123',
        email: 'officer3@police.gov',
        name: 'Arjun Sharma',
        role: 'officer',
        badgeId: 'BD1003',
        rank: 'Police Sub-Inspector',
        station: 'West Police Station',
        contact: '+91 9988776600',
      },
    ];

    const users = [];
    
    for (const admin of adminUsers) {
      const user = new User(admin);
      await user.save();
      users.push(user);
      console.log(`   ✅ Created admin: ${admin.username}`);
    }
    
    for (const officer of officerUsers) {
      const user = new User(officer);
      await user.save();
      users.push(user);
      console.log(`   ✅ Created officer: ${officer.username}`);
    }
    
    console.log(`✅ Created ${users.length} users\n`);

    // Create Duty Locations
    console.log('📍 Creating duty locations...');
    const dutyLocations = await DutyLocation.insertMany([
      {
        name: 'Central Police Station',
        latitude: 12.9716,
        longitude: 77.5946,
        radiusMeters: 100,
        description: 'Main police headquarters',
      },
      {
        name: 'City Market Checkpoint',
        latitude: 12.9613,
        longitude: 77.5764,
        radiusMeters: 150,
        description: 'Market security checkpoint',
      },
      {
        name: 'Metro Station Security',
        latitude: 12.9857,
        longitude: 77.5859,
        radiusMeters: 200,
        description: 'Metro station security post',
      },
      {
        name: 'Highway Patrol Point',
        latitude: 12.9560,
        longitude: 77.5880,
        radiusMeters: 250,
        description: 'Highway traffic control',
      },
      {
        name: 'Airport Security Zone',
        latitude: 13.1939,
        longitude: 77.7064,
        radiusMeters: 300,
        description: 'Airport security perimeter',
      },
    ]);
    console.log(`✅ Created ${dutyLocations.length} duty locations\n`);

    // Create Case Files
    console.log('📋 Creating case files...');
    const officerId = users[3]._id; // First officer
    const cases = await Case.insertMany([
      {
        title: 'Vehicle Theft Investigation',
        description: 'Investigation of multiple vehicle thefts in the Jayanagar area',
        status: 'in-progress',
        startDate: new Date('2025-03-15'),
        officerId: officerId,
      },
      {
        title: 'Fraud Prevention Operation',
        description: 'Undercover operation to prevent fraud in local businesses',
        status: 'open',
        startDate: new Date('2025-04-01'),
        officerId: officerId,
      },
      {
        title: 'Traffic Violation Enforcement',
        description: 'Enforcing traffic rules around school zones',
        status: 'closed',
        startDate: new Date('2025-02-10'),
        endDate: new Date('2025-03-10'),
        officerId: officerId,
      },
      {
        title: 'Public Safety Campaign',
        description: 'Community outreach program for public safety awareness',
        status: 'in-progress',
        startDate: new Date('2025-03-20'),
        officerId: officerId,
      },
      {
        title: 'Cyber Crime Investigation',
        description: 'Investigation of online fraud targeting elderly citizens',
        status: 'open',
        startDate: new Date('2025-04-05'),
        officerId: officerId,
      },
    ]);
    console.log(`✅ Created ${cases.length} case files\n`);

    // Create Attendance Records
    console.log('⏰ Creating attendance records...');
    const attendanceRecords = await Attendance.insertMany([
      {
        officerId: officerId,
        dutyLocationId: dutyLocations[0]._id.toString(),
        dutyLocationName: 'Central Police Station',
        checkInTime: new Date('2025-04-14T09:00:00'),
        checkOutTime: new Date('2025-04-14T17:00:00'),
        status: 'present',
        verified: true,
        latitude: 12.9716,
        longitude: 77.5946,
      },
      {
        officerId: officerId,
        dutyLocationId: dutyLocations[1]._id.toString(),
        dutyLocationName: 'City Market Checkpoint',
        checkInTime: new Date('2025-04-13T09:15:00'),
        checkOutTime: new Date('2025-04-13T17:00:00'),
        status: 'late',
        verified: true,
        latitude: 12.9613,
        longitude: 77.5764,
      },
      {
        officerId: officerId,
        dutyLocationId: dutyLocations[2]._id.toString(),
        dutyLocationName: 'Metro Station Security',
        checkInTime: new Date('2025-04-12T09:00:00'),
        checkOutTime: new Date('2025-04-12T17:00:00'),
        status: 'present',
        verified: true,
        latitude: 12.9857,
        longitude: 77.5859,
      },
      {
        officerId: officerId,
        dutyLocationId: dutyLocations[0]._id.toString(),
        dutyLocationName: 'Central Police Station',
        checkInTime: new Date('2025-04-11T08:50:00'),
        checkOutTime: new Date('2025-04-11T17:00:00'),
        status: 'present',
        verified: true,
        latitude: 12.9716,
        longitude: 77.5946,
      },
      {
        officerId: officerId,
        dutyLocationId: dutyLocations[1]._id.toString(),
        dutyLocationName: 'City Market Checkpoint',
        checkInTime: new Date('2025-04-10T09:00:00'),
        checkOutTime: new Date('2025-04-10T17:00:00'),
        status: 'present',
        verified: true,
        latitude: 12.9613,
        longitude: 77.5764,
      },
    ]);
    console.log(`✅ Created ${attendanceRecords.length} attendance records\n`);

    // Create Salary Records
    console.log('💰 Creating salary records...');
    const salaryRecords = await Salary.insertMany([
      {
        officerId: officerId,
        amount: 45000,
        month: 'March',
        year: 2025,
        status: 'paid',
      },
      {
        officerId: officerId,
        amount: 45000,
        month: 'February',
        year: 2025,
        status: 'paid',
        bonusAmount: 5000,
      },
      {
        officerId: officerId,
        amount: 45000,
        month: 'January',
        year: 2025,
        status: 'paid',
      },
      {
        officerId: officerId,
        amount: 45000,
        month: 'December',
        year: 2024,
        status: 'paid',
        bonusAmount: 10000,
      },
      {
        officerId: officerId,
        amount: 50000,
        month: 'April',
        year: 2025,
        status: 'pending',
      },
    ]);
    console.log(`✅ Created ${salaryRecords.length} salary records\n`);

    // Create Duty Assignments
    console.log('🚔 Creating duty assignments...');
    const dutyAssignments = await DutyAssignment.insertMany([
      {
        officerId: users[3]._id,
        dutyLocationId: dutyLocations[0]._id,
        assignedDate: new Date('2025-04-15'),
        startTime: '09:00',
        endTime: '17:00',
        status: 'active',
      },
      {
        officerId: users[4]._id,
        dutyLocationId: dutyLocations[1]._id,
        assignedDate: new Date('2025-04-15'),
        startTime: '09:00',
        endTime: '17:00',
        status: 'active',
      },
      {
        officerId: users[5]._id,
        dutyLocationId: dutyLocations[2]._id,
        assignedDate: new Date('2025-04-15'),
        startTime: '17:00',
        endTime: '22:00',
        status: 'active',
      },
      {
        officerId: users[3]._id,
        dutyLocationId: dutyLocations[3]._id,
        assignedDate: new Date('2025-04-14'),
        startTime: '22:00',
        endTime: '06:00',
        status: 'completed',
      },
    ]);
    console.log(`✅ Created ${dutyAssignments.length} duty assignments\n`);

    // Summary
    console.log('═══════════════════════════════════════');
    console.log('✅ DATABASE SEEDING COMPLETED!\n');
    console.log('📊 SUMMARY:');
    console.log(`   Users: ${users.length}`);
    console.log(`   Duty Locations: ${dutyLocations.length}`);
    console.log(`   Cases: ${cases.length}`);
    console.log(`   Attendance Records: ${attendanceRecords.length}`);
    console.log(`   Salary Records: ${salaryRecords.length}`);
    console.log(`   Duty Assignments: ${dutyAssignments.length}`);
    console.log('═══════════════════════════════════════\n');
    console.log('📝 TEST CREDENTIALS:');
    console.log('   Admin Users (Password: admin123):');
    console.log('      • Rahul.S');
    console.log('      • Pujari Jayasai');
    console.log('      • Pavan Kumar S H');
    console.log('   Officer Users (Password: password123):');
    console.log('      • officer1');
    console.log('      • officer2');
    console.log('      • officer3');
    console.log('═══════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

seedDatabase();
