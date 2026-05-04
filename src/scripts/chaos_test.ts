import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!
);

async function testChaos() {
  const TEST_CLIENT_ID = 'chaos-test-user';
  console.log('--- Chaos Test: Concurrent Heartbeats ---');
  
  // Simulate tab 1
  console.log('Tab 1 heartbeat...');
  await supabase.from('sessions').upsert({
    client_id: TEST_CLIENT_ID,
    status: 'active'
  }, { onConflict: 'client_id' });

  // Simulate tab 2 (immediately after)
  console.log('Tab 2 heartbeat...');
  await supabase.from('sessions').upsert({
    client_id: TEST_CLIENT_ID,
    status: 'active'
  }, { onConflict: 'client_id' });

  // Check count
  const { count } = await supabase
    .from('sessions')
    .select('*', { count: 'exact', head: true })
    .eq('client_id', TEST_CLIENT_ID);

  console.log(`Sessions for client: ${count} (Expected: 1)`);
  
  if (count === 1) {
    console.log('SUCCESS: Singleton logic works (Upsert deduplication).');
  } else {
    console.log('FAIL: Multiple sessions created for same client.');
  }

  // Cleanup
  await supabase.from('sessions').delete().eq('client_id', TEST_CLIENT_ID);
}

testChaos();
