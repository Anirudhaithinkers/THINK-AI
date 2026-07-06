import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { MessageSquare } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export default function Navbar() {
  const { selectedConversation } = useSelector(
    (state: RootState) => state.conversation
  );
  const { messages } = useSelector((state: RootState) => state.message);

  return (
    <Box className="h-14 flex items-center justify-between px-5 border-b border-zinc-200 bg-white shrink-0">
      <Stack direction="row" className="items-center gap-2.5">
        <Box className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200">
          <MessageSquare size={15} className="text-zinc-700" />
        </Box>
        <h2 className="text-[16px] font-semibold text-zinc-900 tracking-tight">
          {selectedConversation?.title}
        </h2>
        <span className="text-[12px] font-medium text-zinc-500 bg-zinc-50 border border-zinc-200 px-2.5 py-0.5 rounded-full">
          {messages.length} Messages
        </span>
      </Stack>
    </Box>
  );
}
