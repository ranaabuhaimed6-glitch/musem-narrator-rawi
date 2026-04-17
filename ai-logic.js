const API_KEY = 'sk-aab16oiJR2I16U0hT_O8Jw'; 

/* ══════════════════════════════════════
   LLM
══════════════════════════════════════ */
async function callnuha(messages, systemPrompt = '', maxTokens = 1200) {
  
  const finalSystemPrompt = systemPrompt || "أنت راوي تاريخي سعودي خبير، تتحدث بأسلوب مشوق وتستخدم مصطلحات تليق بالتراث السعودي.";
  
  const body = { 
    model: 'nuha-2.0', 
    max_tokens: maxTokens, 
    messages: [{ role: 'system', content: finalSystemPrompt }, ...messages] 
  };

  const res = await fetch('https://elmodels.ngrok.app/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return data.choices[0].message.content || '';
}

/* ══════════════════════════════════════
   TTS
══════════════════════════════════════ */
async function callTTS(text) {
  const res = await fetch('https://elmodels.ngrok.app/v1/audio/speech', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: 'elm-tts', 
      voice: 'default',
      input: text,
    }),
  });

  if (!res.ok) throw new Error('فشل في تشغيل الصوت');

  const audioBlob = await res.blob();
  return URL.createObjectURL(audioBlob);
}



window.callnuha = callnuha;
window.callTTS = callTTS;