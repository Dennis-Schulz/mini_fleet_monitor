import WebSocket, { WebSocketServer } from 'ws';

let wss = null;

function setupWS(server, redisSub) {
  wss = new WebSocketServer({ server });

  console.log("WebSocket server started");

  wss.on("connection", (socket) => {
    console.log("Client connected to WS");

    socket.send(JSON.stringify({ type: "connection", message: "WS connected" }));
  });

  redisSub.subscribe("robot_updates");

  redisSub.on("message", (channel, message) => {
    if (channel === "robot_updates") {
      broadcast(message);
    }
  });
}

function broadcast(data) {
  if (!wss) return;

  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}

export { wss, setupWS };
