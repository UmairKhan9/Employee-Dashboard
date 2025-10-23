// Simple API test script to verify backend connections
const API_BASE = 'https://localhost:44384/api';

const testApiConnection = async () => {
  console.log('Testing API connections...');
  
  const endpoints = [
    'Employees',
    'Departments', 
    'Teams',
    'EmployeeTypes',
    'TeamTypes'
  ];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`${API_BASE}/${endpoint}`);
      if (response.ok) {
        const data = await response.json();
        console.log(`✅ ${endpoint}: ${data.length} records found`);
      } else {
        console.log(`❌ ${endpoint}: HTTP ${response.status} - ${response.statusText}`);
      }
    } catch (error) {
      console.log(`❌ ${endpoint}: Connection failed - ${error.message}`);
    }
  }
};

// Export for use in development
if (typeof window !== 'undefined') {
  window.testApiConnection = testApiConnection;
}

export default testApiConnection;

