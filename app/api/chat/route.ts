import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { messages, sessionId: clientSessionId } = await req.json();
    const lastMessage = messages[messages.length - 1];
    
    // 1. Détection d'email et intention
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const detectedEmail = lastMessage.content.match(emailRegex)?.[0] || null;
    let intent = "general";
    const lowerMsg = lastMessage.content.toLowerCase();
    if (lowerMsg.includes("devis") || lowerMsg.includes("prix")) intent = "demande_devis";

    // 2. Préparation du payload N8N
    const sessionId = clientSessionId || `sess_${Date.now()}`;
    const n8nPayload = {
      sessionId: sessionId,
      chatInput: lastMessage.content,
      email: detectedEmail,
      intent: intent,
      history: messages.slice(0, -1)
    };

    if (!process.env.N8N_WEBHOOK_URL) {
      throw new Error('N8N_WEBHOOK_URL non configurée');
    }

    // 3. Appel N8N
    const response = await fetch(process.env.N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(n8nPayload),
    });

    const rawText = await response.text();
    let n8nReply = "";

    if (!response.ok) {
      console.error('N8N Response Error:', rawText);
      n8nReply = `Erreur N8N (${response.status}): ${rawText.slice(0, 100)}`;
    } else {
      // Extraction par Regex (Ultra-robuste contre les flux fragmentés ou malformés)
      try {
        let aggregatedText = "";
        
        // 1. On cherche tous les morceaux de "content":"..."
        const contentMatches = rawText.matchAll(/"content"\s*:\s*"((?:[^"\\]|\\.)*)"/g);
        for (const match of contentMatches) {
          // On décode les échappements JSON (\n, \", etc.)
          try {
            aggregatedText += JSON.parse(`"${match[1]}"`);
          } catch {
            aggregatedText += match[1];
          }
        }

        // 2. Fallback : si pas de fragments, on cherche les champs classiques
        if (!aggregatedText.trim()) {
          const fields = ['output', 'text', 'reply', 'message', 'response', 'result'];
          for (const field of fields) {
            const fieldMatch = rawText.match(new RegExp(`"${field}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
            if (fieldMatch) {
              try {
                aggregatedText = JSON.parse(`"${fieldMatch[1]}"`);
              } catch {
                aggregatedText = fieldMatch[1];
              }
              break;
            }
          }
        }

        n8nReply = aggregatedText.trim() || rawText.slice(0, 500);
      } catch (e) {
        n8nReply = `Erreur lecture flux : ${rawText.slice(0, 100)}`;
      }
    }

    // 4. Sauvegarde Supabase
    let syncError = null;
    try {
      let leadId = null;
      if (detectedEmail) {
        const { data: leadData, error: lErr } = await supabase
          .from('leads')
          .upsert({ email: detectedEmail, intent: intent, status: 'Nouveau' }, { onConflict: 'email' })
          .select('id').single();
        
        if (lErr) syncError = `Lead: ${lErr.message}`;
        leadId = leadData?.id;
      }

      const { error: cErr } = await supabase.from('conversations').upsert({
        session_id: sessionId,
        lead_id: leadId,
        messages: [...messages, { role: 'assistant', content: n8nReply }],
        updated_at: new Date().toISOString()
      }, { onConflict: 'session_id' });

      if (cErr) syncError = (syncError ? syncError + " | " : "") + `Conv: ${cErr.message}`;
    } catch (dbError: any) {
      console.error('Supabase Sync Error:', dbError);
      syncError = dbError.message;
    }

    return NextResponse.json({ 
      text: n8nReply, 
      session_id: sessionId
    });

  } catch (error: any) {
    console.error('Global Chat Error:', error);
    return NextResponse.json(
      { text: `Désolé, une erreur est survenue : ${error.message}` },
      { status: 500 }
    );
  }
}
