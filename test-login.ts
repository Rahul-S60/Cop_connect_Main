/**
 * Quick test to verify backend login is working
 * Run: npx tsx test-login.ts
 */

async function testLogin() {
  const baseUrl = 'http://localhost:5000';
  const credentials = {
    username: 'officer1',
    password: 'password123'
  };

  console.log('╔═══════════════════════════════════════════════╗');
  console.log('║  🔐 Testing Backend Login Endpoint           ║');
  console.log('╚═══════════════════════════════════════════════╝\n');

  console.log(`📍 Testing: POST ${baseUrl}/api/auth/login`);
  console.log(`📋 Credentials: ${credentials.username} / ${credentials.password}\n`);

  try {
    console.log('⏳ Sending login request...\n');
    
    const response = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(credentials)
    });

    console.log(`📊 Response Status: ${response.status} ${response.statusText}`);
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('\n✅ LOGIN SUCCESSFUL!\n');
      console.log('📦 Response Data:');
      console.log(`   ├─ Token: ${data.token?.substring(0, 50)}...`);
      console.log(`   ├─ User ID: ${data.user?.id}`);
      console.log(`   ├─ User: ${data.user?.name}`);
      console.log(`   ├─ Role: ${data.user?.role}`);
      console.log(`   ├─ Badge: ${data.user?.badgeId}`);
      console.log(`   └─ Station: ${data.user?.station}`);
      
      console.log('\n✅ Backend API is working correctly!');
      console.log('✅ Database authentication is functional!');
      console.log('✅ JWT token generation is working!\n');
      
    } else {
      console.log('\n❌ LOGIN FAILED!\n');
      console.log('📦 Error Response:');
      console.log(`   └─ ${data.message || JSON.stringify(data)}`);
      
      console.log('\n💡 Troubleshooting:');
      console.log('   1. Is the backend server running? (npm run server)');
      console.log('   2. Is MongoDB running? (mongod)');
      console.log('   3. Have you seeded the database? (npm run seed)');
      console.log('   4. Are credentials correct? (check validate-setup.ts output)\n');
    }

  } catch (error: any) {
    console.log('\n❌ CONNECTION ERROR!\n');
    console.log('❌ Cannot reach backend server!\n');
    console.log('📍 Error:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   1. Backend server is running: npm run server');
    console.log('   2. MongoDB is running: mongod');
    console.log('   3. Backend is on PORT 5000\n');
  }
}

testLogin();
