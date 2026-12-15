import { writeFileSync, existsSync, readFileSync } from "fs";
import path from "path";

const configPath = path.join(process.cwd(), "config.json");
let map: Record<string, string> = {};
if (existsSync(configPath)) {
  map = JSON.parse(readFileSync(configPath, "utf-8"));
}

const queuePath = path.join(process.cwd(), "queue.txt");
const queue: string[] = [];

// Procesar cola
setInterval(() => {
  if (queue.length === 0 || existsSync(queuePath)) return;
  const nextCommand = queue.shift();
  if (nextCommand) {
    writeFileSync(queuePath, nextCommand, "utf-8");
    console.log(`[CLEO QUEUE] Comando enviado: "${nextCommand}" (Pendientes: ${queue.length})`);
  }
}, 3000);

// --- CONEXIÓN SSE NATIVA CON FETCH EN BUN ---
const STREAMLOOTS_TOKEN = "XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX";
const sseUrl = `https://widgets.streamloots.com/alerts/${STREAMLOOTS_TOKEN}/media-stream`;

async function listenStreamloots() {
  try {
    const res = await fetch(sseUrl);
    if (!res.body) return;

    const reader = res.body.getReader(),decoder = new TextDecoder();
    let buffer = "";

    console.log("✅ Escuchando alertas de Streamloots...");

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || ""; // Mantener la línea incompleta para la siguiente lectura

      for (const line of lines) {
        if (line.startsWith("data:")) {
          const rawData = line.slice(5).trim();
          if (!rawData) continue;
          try {
            const payload = JSON.parse(rawData);
          
            // Extraer el nombre de la carta desde payload.data.cardName
            const cardName = payload?.data?.cardName || payload?.data?.card?.name;
            if (!cardName) continue;
          
            const normalizedCard = cardName.toLowerCase().trim();
            const action = map[normalizedCard];
          
            if (action) {
              queue.push(action);
              console.log(`🎯 Carta canjeada: "${normalizedCard}" -> Acción añadida: "${action}"`);
            } else {''}
          } catch (err) {}
        }
      }
    }
  } catch (err) {
    console.error("Conexión interrumpida, reintentando en 5s...", err);
    setTimeout(listenStreamloots, 5000);
  }
}

listenStreamloots();