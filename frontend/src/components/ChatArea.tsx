import Stack from "@mui/material/Stack";
import { useState } from "react";
import AIBanner from "./AiBanner";
import ChatInput from "./ChatInput";
import MessageList from "./MessageList";
import Navbar from "./Navbar";
import type { BannerState } from "../types";

export default function ChatArea() {
  const [banner, setBanner] = useState<BannerState>({
    open: false,
    title: "",
    message: "",
  });

  return (
    <Stack className="flex-1 flex flex-col min-w-0 min-h-0">
      <Navbar />
      <MessageList />
      <AIBanner
        open={banner.open}
        title={banner.title}
        message={banner.message}
        onClose={() =>
          setBanner({
            ...banner,
            open: false,
          })
        }
      />
      <ChatInput setBanner={setBanner} />
    </Stack>
  );
}
