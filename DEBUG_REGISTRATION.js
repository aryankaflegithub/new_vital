// Debug Hospital Registration
// Add this to check what's being sent to backend

// Open browser DevTools Console (F12 → Console tab)
// Then paste this code:

// Check what data is being sent
const testRegistration = async () => {
  const testData = {
    name: "Test Hospital",
    email: "test@hospital.com",
    password: "TestPass123",
    role: "hospital",
    hospitalName: "City Medical Center",
    license: "LIC" + Date.now(), // Unique license
    address: {
      street: "123 Main Street",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400001"
    },
    contact: {
      phone: "+91-9876543210"
    },
    location: {
      lat: 19.0760,
      lng: 72.8479
    }
  };

  console.log('📤 Sending registration data:', JSON.stringify(testData, null, 2));

  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    console.log('📥 Response status:', response.status);
    console.log('📥 Response data:', result);

    if (!response.ok) {
      console.error('❌ Error:', result.message || result.error);
      console.error('Full error:', result);
    } else {
      console.log('✅ Success!');
    }
  } catch (error) {
    console.error('❌ Network error:', error);
  }
};

// Run it
testRegistration();
