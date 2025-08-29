import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ message, provider }, { rejectWithValue }) => {
    try {
      let url = '';
      if (provider) {
        url = `http://localhost:8080/chat/provider?provider=${provider}&message=${encodeURIComponent(message)}`;
      } else {
        url = `http://localhost:8080/chat?message=${encodeURIComponent(message)}`;
      }
      const response = await axios.get(url);
      return { message, provider, response: response.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    history: [], // { role: 'user'|'assistant', message: string }
    loading: false,
    error: null,
  },
  reducers: {
    clearChat(state) {
      state.history = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.history.push({ role: 'user', message: action.payload.message });
        state.history.push({ role: 'assistant', message: action.payload.response });
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearChat } = chatSlice.actions;
export default chatSlice.reducer;
