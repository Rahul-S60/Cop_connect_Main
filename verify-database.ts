import { connectDB } from './src/integrations/mongodb/connection';
import User from './src/integrations/mongodb/models/User';
import Case from './src/integrations/mongodb/models/Case';
import Attendance from './src/integrations/mongodb/models/Attendance';
import Salary from './src/integrations/mongodb/models/Salary';
import DutyLocation from './src/integrations/mongodb/models/DutyLocation';
import DutyAssignment from './src/integrations/mongodb/models/DutyAssignment';

async function verifyDatabase() {
  try {
    await connectDB();
    console.log('🔍 MongoDB Database Verification\n');
    console.log('═══════════════════════════════════════════════════════\n');

    // Verify Users
    const users = await User.find().select('-password');
    console.log(`👥 USERS (${users.length} records):`);
    users.forEach((user) => {
      console.log(`   ├─ ${user.username} | ${user.name} | ${user.role}`);
    });
    console.log('');

    // Verify Duty Locations
    const dutyLocations = await DutyLocation.find();
    console.log(`📍 DUTY LOCATIONS (${dutyLocations.length} records):`);
    dutyLocations.forEach((location) => {
      console.log(`   ├─ ${location.name} | Lat: ${location.latitude}, Long: ${location.longitude}`);
    });
    console.log('');

    // Verify Cases
    const cases = await Case.find().populate('officerId', 'name');
    console.log(`📋 CASES (${cases.length} records):`);
    cases.forEach((caseFile) => {
      console.log(
        `   ├─ ${caseFile.title} | Status: ${caseFile.status} | Officer: ${
          caseFile.officerId ? (caseFile.officerId as any).name : 'N/A'
        }`
      );
    });
    console.log('');

    // Verify Attendance
    const attendance = await Attendance.find();
    console.log(`⏰ ATTENDANCE RECORDS (${attendance.length} records):`);
    attendance.forEach((record) => {
      const checkInTime = new Date(record.checkInTime).toLocaleString();
      console.log(
        `   ├─ ${record.dutyLocationName} | ${checkInTime} | Status: ${record.status}`
      );
    });
    console.log('');

    // Verify Salary
    const salaries = await Salary.find();
    console.log(`💰 SALARY RECORDS (${salaries.length} records):`);
    salaries.forEach((salary) => {
      console.log(
        `   ├─ ₹${salary.amount} | ${salary.month} ${salary.year} | Status: ${salary.status}`
      );
    });
    console.log('');

    // Verify Duty Assignments
    const dutyAssignments = await DutyAssignment.find()
      .populate('officerId', 'name')
      .populate('dutyLocationId', 'name');
    console.log(`🚔 DUTY ASSIGNMENTS (${dutyAssignments.length} records):`);
    dutyAssignments.forEach((assignment) => {
      console.log(
        `   ├─ ${(assignment.officerId as any).name} → ${
          (assignment.dutyLocationId as any).name
        } | ${assignment.startTime}-${assignment.endTime} | ${assignment.status}`
      );
    });
    console.log('');

    // Summary Statistics
    console.log('═══════════════════════════════════════════════════════');
    console.log('📊 DATABASE STATISTICS:\n');
    console.log(`   ✅ Users:               ${users.length}`);
    console.log(`   ✅ Duty Locations:      ${dutyLocations.length}`);
    console.log(`   ✅ Cases:               ${cases.length}`);
    console.log(`   ✅ Attendance Records:  ${attendance.length}`);
    console.log(`   ✅ Salary Records:      ${salaries.length}`);
    console.log(`   ✅ Duty Assignments:    ${dutyAssignments.length}`);
    console.log(`   ${'─'.repeat(45)}`);
    console.log(
      `   📦 Total Records:       ${
        users.length +
        dutyLocations.length +
        cases.length +
        attendance.length +
        salaries.length +
        dutyAssignments.length
      }`
    );
    console.log('═══════════════════════════════════════════════════════\n');

    console.log('✅ Database verification completed successfully!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error verifying database:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

verifyDatabase();
