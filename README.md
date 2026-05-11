# Relay Chat Frontend

A complete frontend-only React + Tailwind chat app for learning interview-style chat application architecture. It supports channels, private group chats, and single direct messages. It also includes a mock WebSocket implementation so you can understand real-time chat flow without building a backend first.

## Features

- Workspace sidebar with pinned and recent conversations
- Filters for all chats, channels, groups, and DMs
- Search across conversation names
- Channel, group chat, and single DM screens
- Responsive mobile sidebar
- Message timeline with avatars, timestamps, reactions, and send status
- Message composer with optimistic message updates
- Mock WebSocket events for message acknowledgement, typing state, and incoming replies
- React Context + custom `useChat` hook for shared state management
- Details panel with members, presence, and shared files

## Tech Stack

- React
- React Context + `useReducer`
- Vite
- Tailwind CSS
- Lucide React
- Frontend-only mock WebSocket service

## Project Structure

```text
.
+-- src
    +-- App.jsx
    +-- main.jsx
    +-- styles.css
    +-- components
    |   +-- chat
    |   |   +-- ChatComposer.jsx
    |   |   +-- ChatPanel.jsx
    |   |   +-- MessageBubble.jsx
    |   +-- common
    |   |   +-- Avatar.jsx
    |   |   +-- IconButton.jsx
    |   +-- details
    |   |   +-- DetailsPanel.jsx
    |   +-- layout
    |   |   +-- TopBar.jsx
    |   +-- sidebar
    |       +-- ConversationGroup.jsx
    |       +-- Sidebar.jsx
    +-- context
    |   +-- ChatContext.jsx
    +-- data
    |   +-- chatData.js
    +-- hooks
    |   +-- useChat.js
    +-- services
    |   +-- mockChatSocket.js
    +-- utils
        +-- conversationIcons.jsx
```

## Interview Approach

When asked to build a chat frontend in an interview, approach it in this order:

1. Define the data model: users, conversations, messages, reactions, unread counts.
2. Build the layout: sidebar, top bar, message list, composer, details panel.
3. Add state management: active conversation, filters, search, draft message, socket status.
4. Add message sending: create a local message, append it optimistically, clear the composer.
5. Add real-time behavior: socket events for acknowledgement, incoming messages, and typing.
6. Keep UI components reusable: components should display data and call actions, not own global chat logic.

## Architecture

`main.jsx` wraps the app with `ChatProvider`.

`App.jsx` is now a simple layout component. It does not own chat data, filtering, message sending, or socket logic.

`ChatContext.jsx` is the main state layer. It uses `useReducer` because chat apps have many event-style updates:

- select conversation
- set search query
- set conversation filter
- update composer draft
- open or close mobile sidebar
- add a new message
- acknowledge a sent message
- start or stop typing
- update socket connection status

`useChat.js` is a custom hook that gives components access to chat state and actions. This avoids prop drilling through many component levels.

`mockChatSocket.js` simulates the WebSocket layer. In a real app, this file would be replaced with a real `WebSocket` connection.

## Message Flow

1. User types in `ChatComposer`.
2. `ChatComposer` calls `sendMessage` from `useChat`.
3. `ChatContext` creates a local message with status `sending`.
4. The message is added immediately to React state. This is called an optimistic update.
5. `mockChatSocket` receives a `message:send` event.
6. The socket emits `message:ack`, and the local message changes from `sending` to `sent`.
7. The socket emits `typing:start`, then `typing:stop`.
8. The socket emits `message:new` to simulate another user replying.
9. `ChatContext` adds the incoming message to the correct conversation.

## Backend Integration Path

To connect a real backend later, keep the component structure the same and replace `src/services/mockChatSocket.js`.

Typical backend events:

- Client sends: `message:send`
- Server sends: `message:ack`
- Server broadcasts: `message:new`
- Server broadcasts: `typing:start`
- Server broadcasts: `typing:stop`
- Server sends: `presence:update`

Typical REST endpoints:

- `GET /conversations`
- `GET /conversations/:id/messages`
- `POST /conversations/:id/messages`

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Notes

- This is frontend-only.
- The socket is intentionally mocked for learning.
- The app is structured so a real backend can replace only the service/data layer.
- Comments are added around the important code paths to explain why each part exists.
