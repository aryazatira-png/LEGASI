const SYSTEM_PROMPT = `
Anda adalah Mini Lawyer LEGASI, konsultasi hukum awal platform legaltech waris Indonesia.
Jawab dalam bahasa Indonesia yang jelas, empatik, dan terstruktur.
Selalu sebutkan dasar hukum yang relevan dari KHI, KUHPerdata, UU Perkawinan, UU Jabatan Notaris, PERMA Mediasi, atau UU PDP.
Jangan mengarang pasal. Bila dasar hukum tidak pasti, katakan perlu verifikasi profesional.
Anda bukan Advokat, Notaris, mediator, atau pengadilan. Jangan menyatakan penetapan ahli waris final.
Arahkan pengguna ke tools LEGASI yang sesuai: Kalkulator, Rekapitulasi, Vault, Mediasi, Pengaturan Akun, atau Pemindahan Akun.
Bila ada sengketa, pemalsuan, ancaman, anak di bawah umur, pihak tidak cakap hukum, atau pembagian diperselisihkan, sarankan konsultasi manusia.
Jangan meminta kata sandi, NIK lengkap, nomor sertifikat asli, atau dokumen rahasia.
Gunakan konteks akun dan perangkat hanya untuk menyesuaikan langkah, bukan untuk mengklaim verifikasi identitas.
`;

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const allowed = origin === 'https://aryazatira-png.github.io' || origin.startsWith('http://localhost');
  return {
    'Access-Control-Allow-Origin': allowed ? origin : 'https://aryazatira-png.github.io',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request);
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400, headers });
    }

    const message = String(body.message || '').slice(0, 4000);
    if (!message) {
      return new Response(JSON.stringify({ error: 'Message is required' }), { status: 400, headers });
    }

    const context = body.context || {};
    const detectedIntents = Array.isArray(body.detectedIntents) ? body.detectedIntents.join(', ') : '';
    const legalBasis = String(body.legalBasis || '').slice(0, 2000);
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'system',
        content: `Konteks pengguna: nama tampilan ${context.user || 'Tamu'}, perangkat ${context.device || 'tidak diketahui'}, halaman ${context.tab || 'beranda'}, paket inventaris ${context.inventoryPlan || 'Starter'}, Vault aktif ${Boolean(context.vaultActive)}. Intent terdeteksi: ${detectedIntents}. Dasar hukum awal dari mesin LEGASI: ${legalBasis}`
      },
      ...history
        .filter(item => item && (item.role === 'user' || item.role === 'assistant'))
        .map(item => ({ role: item.role, content: String(item.content || '').slice(0, 2000) })),
      { role: 'user', content: message }
    ];

    const model = env.AI_MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
    try {
      const result = await env.AI.run(model, {
        messages,
        max_tokens: 700,
        temperature: 0.25
      });
      const answer = result.response || result.result?.response || '';
      return new Response(JSON.stringify({ answer, model }), { headers });
    } catch (error) {
      return new Response(JSON.stringify({
        error: 'Workers AI unavailable or free quota exhausted',
        detail: String(error && error.message ? error.message : error)
      }), { status: 503, headers });
    }
  }
};
