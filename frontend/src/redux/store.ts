import { configureStore } from "@reduxjs/toolkit";
import conversationSlice from "./conversation.slice";
import messageSlice from "./message.slice";
import userSlice from "./user.slice";

export const store = configureStore({
  reducer: {
    user: userSlice,
    conversation: conversationSlice,
    message: messageSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
