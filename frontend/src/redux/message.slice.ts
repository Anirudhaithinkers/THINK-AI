import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Artifact, Message } from "../types";

interface MessageState {
  messages: Message[];
  isLoading: boolean;
  artifacts: Artifact[];
}

const initialState: MessageState = {
  messages: [],
  isLoading: false,
  artifacts: [],
};

export const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setArtifacts: (state, action: PayloadAction<Artifact[]>) => {
      state.artifacts = action.payload;
    },
  },
});

export const { setMessages, addMessage, setIsLoading, setArtifacts } =
  messageSlice.actions;

export default messageSlice.reducer;
