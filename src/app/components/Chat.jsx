"use client";

import { useEffect, useState } from "react";
import { connectSocket, joinRoom, sendMessage } from "../services/socket";
import { useRouter } from "next/navigation";

export default function Chat() {
  const router = useRouter();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const socket = connectSocket(token, (data) => {
      if (data.type === "history") setMessages(data.messages);
      if (data.type === "message") setMessages(prev => [...prev, data]);
    });

    socket.onopen = () => joinRoom("room1");
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
        {messages.map((m, i) => (
          <div key={i} className="mb-2">
            <b>{m.userId}:</b> {m.text}
          </div>
        ))}
      </div>

      <div className="p-4 bg-white flex gap-2">
        <input
          className="flex-1 border rounded px-4 py-2"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type a message"
        />
        <button
          onClick={() => {
            sendMessage(text);
            setText("");
          }}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
