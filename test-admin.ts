async function testAdminLogin() {
  console.log('🧪 Testing Admin Credentials\n');

  const admins = [
    { username: 'Rahul.S', password: 'admin123' },
    { username: 'Pujari Jayasai', password: 'admin123' },
    { username: 'Pavan Kumar S H', password: 'admin123' }
  ];

  for (const admin of admins) {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: admin.username, password: admin.password })
      });

      const data = await response.json();

      if (response.ok) {
        console.log(`✅ ${admin.username}`);
        console.log(`   Name: ${data.user.name}`);
        console.log(`   Role: ${data.user.role}\n`);
      } else {
        console.log(`❌ ${admin.username}: ${data.message}\n`);
      }
    } catch (error) {
      console.log(`❌ ${admin.username}: ${error}\n`);
    }
  }
}

testAdminLogin();
