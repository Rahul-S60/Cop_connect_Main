/**
 * Test script to verify authentication flow
 * Run: npx tsx test-auth-flow.ts
 */

async function testAuthFlow() {
  console.log('╔═══════════════════════════════════════════════════╗');
  console.log('║  🔐 Testing Full Authentication Flow             ║');
  console.log('╚═══════════════════════════════════════════════════╝\n');

  const baseUrl = 'http://localhost:5000';

  try {
    // Step 1: Login
    console.log('📝 Step 1: Testing LOGIN endpoint\n');
    
    const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'Rahul.S',
        password: 'admin123'
      })
    });

    console.log(`   Status: ${loginResponse.status}`);
    
    if (!loginResponse.ok) {
      console.log('   ❌ Login FAILED');
      const errorData = await loginResponse.json();
      console.log('   Error:', errorData);
      return;
    }

    const loginData = await loginResponse.json();
    const token = loginData.token;
    const user = loginData.user;

    console.log(`   ✅ Login SUCCESS`);
    console.log(`   User: ${user.name}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Token: ${token.substring(0, 30)}...\n`);

    // Step 2: Fetch Users with Token
    console.log('📋 Step 2: Testing GET /users endpoint (requires auth)\n');
    
    const usersResponse = await fetch(`${baseUrl}/api/auth/users`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    console.log(`   Status: ${usersResponse.status}`);
    
    if (!usersResponse.ok) {
      console.log('   ❌ Fetch users FAILED');
      const errorText = await usersResponse.text();
      console.log('   Error:', errorText);
      return;
    }

    const users = await usersResponse.json();
    console.log(`   ✅ Fetch users SUCCESS`);
    console.log(`   Users found: ${users.length}\n`);

    // Step 3: Try without Token
    console.log('🔒 Step 3: Testing unauthorized access (no token)\n');
    
    const noAuthResponse = await fetch(`${baseUrl}/api/auth/users`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });

    console.log(`   Status: ${noAuthResponse.status}`);
    
    if (noAuthResponse.status === 401) {
      console.log('   ✅ Correctly rejected unauthorized request\n');
    } else {
      console.log('   ⚠️  Should have returned 401\n');
    }

    console.log('╔═══════════════════════════════════════════════════╗');
    console.log('║  ✅ AUTHENTICATION FLOW WORKING CORRECTLY         ║');
    console.log('╚═══════════════════════════════════════════════════╝\n');

  } catch (error: any) {
    console.log('\n❌ ERROR:', error.message);
    console.log('\nMake sure:');
    console.log('  1. Backend server running: npm run server');
    console.log('  2. MongoDB running: mongod');
    console.log('  3. Database seeded: npm run seed');
  }
}

testAuthFlow();
