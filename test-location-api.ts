const API_BASE = 'http://localhost:5000';

async function testLocationAssignment() {
  try {
    console.log('\n🧪 Testing Location Assignment API\n');
    
    // Step 1: Get all officers
    console.log('1️⃣  Fetching all officers...');
    const officersRes = await fetch(`${API_BASE}/api/officers`);
    if (!officersRes.ok) {
      throw new Error(`Failed to fetch officers: ${officersRes.status}`);
    }
    const officers = await officersRes.json();
    console.log(`   ✅ Found ${officers.length} officers\n`);
    
    if (officers.length === 0) {
      console.log('   ❌ No officers found!');
      process.exit(1);
    }
    
    const officer = officers[0];
    console.log(`   Testing with: ${officer.name} (ID: ${officer._id})\n`);
    
    // Step 2: Create a test location
    const testLocation = {
      id: 'test-' + Date.now(),
      name: 'Test Location',
      latitude: 12.9716,
      longitude: 77.5946,
      radiusMeters: 100
    };
    
    console.log('2️⃣  Assigning location to officer...');
    console.log(`   Location: ${testLocation.name}`);
    console.log(`   Coordinates: ${testLocation.latitude}, ${testLocation.longitude}\n`);
    
    const assignRes = await fetch(`${API_BASE}/api/officers/${officer._id}/assign-location`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ assignedLocation: testLocation }),
    });
    
    console.log(`   Response Status: ${assignRes.status}`);
    
    if (!assignRes.ok) {
      const error = await assignRes.json();
      throw new Error(`API Error: ${error.message}`);
    }
    
    const result = await assignRes.json();
    console.log(`   ✅ Assignment successful!\n`);
    console.log(`   Response:`, JSON.stringify(result, null, 2));
    
    // Step 3: Verify the assignment
    console.log('\n3️⃣  Verifying assignment...');
    const verifyRes = await fetch(`${API_BASE}/api/officers/${officer._id}`);
    if (!verifyRes.ok) {
      throw new Error(`Failed to verify: ${verifyRes.status}`);
    }
    
    const updated = await verifyRes.json();
    console.log(`   Officer Name: ${updated.name}`);
    console.log(`   Has Location: ${!!updated.assignedLocation}`);
    
    if (updated.assignedLocation) {
      console.log(`   Location Name: ${updated.assignedLocation.name}`);
      console.log(`   Location Coords: ${updated.assignedLocation.latitude}, ${updated.assignedLocation.longitude}`);
      console.log(`   ✅ Location verified in database!\n`);
    } else {
      console.log(`   ❌ Location NOT found in database!\n`);
    }
    
    process.exit(0);
  } catch (error: any) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

testLocationAssignment();
