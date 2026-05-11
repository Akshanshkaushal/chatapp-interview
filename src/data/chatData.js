// STEP 02 - Define the chat data model before building UI.
// Before building UI, define the shape of your data.
// For a chat app, always think in these models first:
// user -> conversation -> message.
export const currentUser = {
  id: "u1",
  name: "Aksha",
  role: "Product Lead",
  avatar: "AK",
  status: "online",
};

export const members = {
  u1: currentUser,
  u2: { id: "u2", name: "Maya Chen", role: "Frontend", avatar: "MC", status: "online" },
  u3: { id: "u3", name: "Noah Singh", role: "Backend", avatar: "NS", status: "busy" },
  u4: { id: "u4", name: "Iris Carter", role: "Design", avatar: "IC", status: "away" },
  u5: { id: "u5", name: "Rohan Mehta", role: "QA", avatar: "RM", status: "online" },
  u6: { id: "u6", name: "Sara Ali", role: "Marketing", avatar: "SA", status: "offline" },
};

// STEP 02.1 - Define static UI options.
// These filters drive the sidebar tabs.
// Keeping them in data makes the UI easy to extend later.
export const conversationFilters = [
  { id: "all", label: "All" },
  { id: "channel", label: "Channels" },
  { id: "group", label: "Groups" },
  { id: "dm", label: "DMs" },
];

// STEP 02.2 - Add mock backend seed data.
// Mock backend data:
// In a real app this would come from GET /conversations
// and GET /conversations/:id/messages.
export const initialConversations = [
  {
    id: "channel-product",
    type: "channel",
    name: "product",
    description: "Roadmap, release planning, and customer feedback.",
    members: ["u1", "u2", "u3", "u4", "u5"],
    unread: 4,
    pinned: true,
    messages: [
      {
        id: "m1",
        senderId: "u4",
        time: "09:18",
        text: "Uploaded the new onboarding wireframes. The shorter first-run flow is feeling much tighter now.",
        reactions: [{ emoji: "OK", count: 3 }],
      },
      {
        id: "m2",
        senderId: "u3",
        time: "09:23",
        text: "API contract is stable for invites, channel membership, and message search. Frontend can integrate against the mock adapter first.",
        reactions: [{ emoji: "Done", count: 2 }],
      },
      {
        id: "m3",
        senderId: "u1",
        time: "09:35",
        text: "Great. I will keep the release checklist grouped by onboarding, message delivery, and workspace admin.",
        reactions: [],
      },
    ],
  },
  {
    id: "channel-engineering",
    type: "channel",
    name: "engineering",
    description: "Build notes, deploys, incidents, and technical decisions.",
    members: ["u1", "u2", "u3", "u5"],
    unread: 0,
    pinned: false,
    messages: [
      {
        id: "m4",
        senderId: "u2",
        time: "10:04",
        text: "I split the chat composer into input, attachment tray, and action bar so mobile stays manageable.",
        reactions: [{ emoji: "Ship", count: 1 }],
      },
      {
        id: "m5",
        senderId: "u5",
        time: "10:11",
        text: "Regression pass is green except notification preferences. I added it to the launch board.",
        reactions: [],
      },
    ],
  },
  {
    id: "group-launch",
    type: "group",
    name: "Launch Room",
    description: "Private room for launch coordination.",
    members: ["u1", "u2", "u4", "u6"],
    unread: 2,
    pinned: true,
    messages: [
      {
        id: "m6",
        senderId: "u6",
        time: "11:02",
        text: "Press draft is ready. I need the final feature names before end of day.",
        reactions: [],
      },
      {
        id: "m7",
        senderId: "u4",
        time: "11:09",
        text: "Brand screenshots are exported in light and dark mode. Sharing the folder after lunch.",
        reactions: [{ emoji: "Nice", count: 4 }],
      },
    ],
  },
  {
    id: "dm-maya",
    type: "dm",
    name: "Maya Chen",
    description: "Direct message",
    members: ["u1", "u2"],
    unread: 1,
    pinned: false,
    messages: [
      {
        id: "m8",
        senderId: "u2",
        time: "12:14",
        text: "Can you review the empty state copy before I wire it into the channel list?",
        reactions: [],
      },
      {
        id: "m9",
        senderId: "u1",
        time: "12:16",
        text: "Yes, send it over. I want it to sound useful without being too cheerful.",
        reactions: [{ emoji: "Like", count: 1 }],
      },
    ],
  },
  {
    id: "dm-noah",
    type: "dm",
    name: "Noah Singh",
    description: "Direct message",
    members: ["u1", "u3"],
    unread: 0,
    pinned: false,
    messages: [
      {
        id: "m10",
        senderId: "u3",
        time: "13:22",
        text: "Presence events are simulated locally for now. Backend can replace the adapter without touching UI state.",
        reactions: [],
      },
    ],
  },
];
