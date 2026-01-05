let socket;

export function connectSocket(token, onMessage) {
  socket = new WebSocket(`ws://localhost:6000/?token=${token}`);

  socket.onmessage = (e) => onMessage(JSON.parse(e.data));
  socket.onerror = console.error;

  return socket;
}

export function joinRoom(roomId) {
  socket.send(JSON.stringify({ type: "join", roomId }));
}

export function sendMessage(text) {
  socket.send(JSON.stringify({ type: "message", text }));
}
