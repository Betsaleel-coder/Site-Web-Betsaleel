const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testSync() {
  console.log('--- TEST DE SYNCHRONISATION SUPABASE ---');
  
  // 1. Test d'insertion dans 'leads'
  console.log('1. Test d\'insertion dans [leads]...');
  const { data: leadData, error: leadError } = await supabase
    .from('leads')
    .upsert({ email: 'test-sync@betsaleel.ai', intent: 'test_auto' }, { onConflict: 'email' })
    .select();
  
  if (leadError) {
    console.error('❌ Erreur LEADS :', leadError.message, leadError.hint || '');
  } else {
    console.log('✅ Succès LEADS !');
  }

  // 2. Test d'insertion dans 'conversations'
  console.log('2. Test d\'insertion dans [conversations]...');
  const { error: convError } = await supabase
    .from('conversations')
    .upsert({
      session_id: 'test_session_' + Date.now(),
      messages: [{ role: 'user', content: 'hello' }],
      updated_at: new Date().toISOString()
    });

  if (convError) {
    console.error('❌ Erreur CONVERSATIONS :', convError.message, convError.hint || '');
  } else {
    console.log('✅ Succès CONVERSATIONS !');
  }
}

testSync();
