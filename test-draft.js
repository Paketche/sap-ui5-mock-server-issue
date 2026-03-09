const axios = require('axios');

const BASE_URL = 'http://localhost:8080/odata/v4/MyService';
const PARENT_ID = 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d';

async function main() {
  try {
    // 1. Edit Parent using draft edit action
    console.log('1. Editing parent...');
    await axios.post(`${BASE_URL}/Parent(ID=${PARENT_ID},IsActiveEntity=true)/MyService.draftEdit`, {
      PreserveChanges: true
    });
    console.log('✓ Parent set to draft mode\n');

    // 2. Verify draft parent exists
    console.log('2. Verifying draft parent exists...');
    const draftParentResponse = await axios.get(`${BASE_URL}/Parent(ID=${PARENT_ID},IsActiveEntity=false)`);
    console.log('✓ Draft parent verified');
    console.log(`  Name: ${draftParentResponse.data.name}\n`);

    // 3. Create child
    console.log('3. Creating child...');
    const childResponse = await axios.post(`${BASE_URL}/Parent(ID=${PARENT_ID},IsActiveEntity=false)/children`, {
      name: 'New Test Child'
    });
    const childId = childResponse.data.ID;
    console.log(`✓ Child created: ${childId}\n`);

    // 4. Delete child
    console.log('4. Deleting child...');
    await axios.delete(`${BASE_URL}/Parent(ID=${PARENT_ID},IsActiveEntity=false)/children(ID=${childId},IsActiveEntity=false)`);
    console.log('✓ Child deleted\n');

    // 5. Get Parent
    console.log('5. Getting parent...');
    const parentResponse = await axios.get(`${BASE_URL}/Parent(ID=${PARENT_ID},IsActiveEntity=false)`);
    console.log('✓ Parent retrieved');
    console.log(`  Name: ${parentResponse.data.name}\n`);

    // 6. Activate draft
    console.log('6. Activating draft...');
    await axios.post(`${BASE_URL}/Parent(ID=${PARENT_ID},IsActiveEntity=false)/MyService.draftActivate`);
    console.log('✓ Draft activated\n');

    console.log('All operations completed successfully');
  } catch (error) {
    console.error('Error:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    }
    process.exit(1);
  }
}

main();
