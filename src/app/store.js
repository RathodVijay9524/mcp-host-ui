import { configureStore } from '@reduxjs/toolkit';      // your old slice (if still used)
import chatMcpReducer from '../features/chat/chatSliceMcp'; // 👈 Corrected import path

const store = configureStore({
  reducer: {
     // optional: legacy
    chatMcp: chatMcpReducer,  // new MCP-aware slice
  },
});

export default store;

