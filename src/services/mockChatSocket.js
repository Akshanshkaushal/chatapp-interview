import { members } from "../data/chatData.js";

// STEP 14 - Mock the WebSocket/backend layer for frontend-only interviews.
// For frontend-only interviews, you can mock the backend with an event emitter.
// Later, replace this file with a real WebSocket implementation.
const remoteUserIds = Object.keys(members).filter((id) => id !== "u1");

function getRandomRemoteUserId(conversation) {
  const remoteMembers = conversation.members.filter((memberId) => memberId !== "u1");
  return remoteMembers[Math.floor(Math.random() * remoteMembers.length)] ?? remoteUserIds[0];
}

function createAutoReply(conversation) {
  // Mock server response:
  // This simulates another user replying after your message is sent.
  const senderId = getRandomRemoteUserId(conversation);

  return {
    id: `remote-${Date.now()}`,
    conversationId: conversation.id,
    senderId,
    time: new Intl.DateTimeFormat("en", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date()),
    text: `Auto reply from ${members[senderId].name}: received your message in ${conversation.name}.`,
    reactions: [],
  };
}

export function createMockChatSocket() {
  const listeners = new Map();
  let connected = false;
  let replyTimerId = null;

  function emit(eventName, payload) {
    // This small event system mimics WebSocket "message" events.
    // Components do not use it directly; ChatContext subscribes to it.
    const eventListeners = listeners.get(eventName) ?? [];
    eventListeners.forEach((listener) => listener(payload));
  }

  function on(eventName, listener) {
    // Components never call this directly.
    // ChatContext subscribes here and converts socket events into reducer actions.
    const eventListeners = listeners.get(eventName) ?? [];
    listeners.set(eventName, [...eventListeners, listener]);

    // Returning an unsubscribe function matches common WebSocket/event-bus patterns.
    return () => {
      const latestListeners = listeners.get(eventName) ?? [];
      listeners.set(
        eventName,
        latestListeners.filter((item) => item !== listener)
      );
    };
  }

  function connect() {
    // A real WebSocket would call new WebSocket(url) and wait for onopen.
    connected = true;
    emit("status", "connected");
  }

  function disconnect() {
    connected = false;
    window.clearTimeout(replyTimerId);
    emit("status", "disconnected");
  }

  function send(eventName, payload) {
    if (!connected) {
      emit("status", "reconnecting");
      window.setTimeout(connect, 700);
      return;
    }

    // A real backend would validate and persist the message, then broadcast it.
    if (eventName === "message:send") {
      // STEP 14.1 - Acknowledge the user's message.
      emit("message:ack", { clientId: payload.id, conversationId: payload.conversationId });

      // STEP 14.2 - Show typing feedback from another user.
      emit("typing:start", {
        conversationId: payload.conversationId,
        userId: getRandomRemoteUserId(payload.conversation),
      });

      replyTimerId = window.setTimeout(() => {
        // STEP 14.3 - Stop typing and deliver an incoming message.
        emit("typing:stop", { conversationId: payload.conversationId });
        emit("message:new", createAutoReply(payload.conversation));
      }, 1200);
    }
  }

  return {
    connect,
    disconnect,
    on,
    send,
  };
}
