const PORT = 6769;
const BRIDGE_URL = "http://localhost:6767/event";

const HTML_UI = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GTA SA Streamloots Tester</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #121212; color: #fff; text-align: center; padding: 20px; }
    h1 { color: #f39c12; margin-bottom: 20px; font-size: 1.5rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; max-width: 480px; margin: 0 auto 20px; }
    button { background: #2c3e50; color: white; border: 2px solid #34495e; padding: 16px; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 1rem; }
    button:active { transform: scale(0.96); background: #e67e22; }
    .custom { display: flex; gap: 8px; max-width: 480px; margin: 0 auto; }
    input { flex: 1; padding: 12px; border-radius: 6px; border: 1px solid #444; background: #222; color: white; font-size: 1rem; }
    #log { margin-top: 20px; color: #2ecc71; font-family: monospace; font-size: 0.95rem; min-height: 1.2em; }
  </style>
</head>
<body>
  <h1>🎮 GTA SA Streamloots Tester</h1>
  <div class="grid">
    <button onclick="send('die')">☠️ Die</button>
    <button onclick="send('heal')">❤️ Heal</button>
    <button onclick="send('tank')">🪖 Tank</button>
    <button onclick="send('wanted')">⭐ Wanted</button>
    <button onclick="send('minigun')">🔫 Give minigun</button>
    <button onclick="send('fix_car')">🚗 Fix car</button>
    <button onclick="send('explode_car')">🚗💥 Explode car</button>
    <button onclick="send('give_money')">+ Cash</button>
    <button onclick="send('take_money')">- Cash</button>
    <button onclick="send('freeze')">❄️ Freezed</button>
    <button onclick="send('low_gravity')">🌑 Low gravity</button>
    <button onclick="send('toggle_chaos')">🤪 Chaos</button>
    <button onclick="send('drunk')">🤪 Borracho</button>
    <button onclick="send('boost')">⚡ Turbo</button>
    <button onclick="send('slow')">🦥 Modo lento</button>
    <button onclick="send('storm')">⛈️ Tormenta</button>
    <button onclick="send('jetpack')">🦺 Jetpack</button>
  </div>
  <div class="custom">
    <input id="cardInput" placeholder="Nombre de carta personalizada" />
    <button onclick="send(document.getElementById('cardInput').value)">Enviar</button>
  </div>
  <div id="log">Listo para enviar eventos...</div>

  <script>
    async function send(card) {
      if (!card) return;
      const log = document.getElementById('log');
      log.innerText = 'Enviando "' + card + '"...';
      try {
        const res = await fetch('/api/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ card })
        });
        const data = await res.json();
        log.innerText = res.ok ? '✅ OK: Accion ' + data.action : '❌ Error: ' + (data.error || 'Falló');
      } catch (err) {
        log.innerText = '❌ Error de red al conectar con el servidor';
      }
    }
  </script>
</body>
</html>`;

Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);

    // Cabeceras CORS para túneles externos
    if (req.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    // Retransmitir el evento POST al Bridge de GTA SA (puerto 6767)
    if (req.method === "POST" && url.pathname === "/api/send") {
      try {
        const body = await req.json();
        const response = await fetch(BRIDGE_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        const data = await response.json();
        return Response.json(data, {
          status: response.status,
          headers: { "Access-Control-Allow-Origin": "*" },
        });
      } catch (err) {
        return Response.json(
          { success: false, error: "No se pudo conectar con el Bridge (puerto 6767)" },
          { status: 500, headers: { "Access-Control-Allow-Origin": "*" } }
        );
      }
    }

    // Servir el panel visual de botones
    return new Response(HTML_UI, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
});

console.log(`📱 Servidor Web de Pruebas ejecutándose en http://localhost:${PORT}`);
console.log(`🌐 Puedes abrir esta URL en tu teléfono o compartirla vía Ngrok (ngrok http ${PORT})`);
