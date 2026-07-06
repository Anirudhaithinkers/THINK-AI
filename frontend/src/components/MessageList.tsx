import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMessages } from "../features/message.api";
import type { RootState } from "../redux/store";
import { setArtifacts, setMessages } from "../redux/message.slice";
import MessageBubble from "./MessageBubble";

const MotionBox = motion.create(Box);

function NeuralPulse() {
  return (
    <Box className="relative w-9 h-9 flex items-center justify-center shrink-0">
      {[0, 0.45, 0.9].map((delay, i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full border border-zinc-300/50"
          initial={{ scale: 0.3, opacity: 0.55 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            delay,
            ease: "easeOut",
          }}
        />
      ))}
      <motion.span
        className="w-2.5 h-2.5 rounded-full bg-zinc-900"
        style={{ boxShadow: "0 0 10px rgba(0,0,0,0.15)" }}
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </Box>
  );
}

const THINKING_LABELS = ["Thinking", "Analyzing", "Reasoning", "Generating"];

function GeneratingIndicator() {
  const [labelIndex, setLabelIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLabelIndex((prev) => (prev + 1) % THINKING_LABELS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const label = THINKING_LABELS[labelIndex];

  return (
    <Stack direction="row" className="items-center gap-3 max-w-[72%] py-1">
      <NeuralPulse />
      <Box className="flex overflow-hidden">
        <AnimatePresence mode="wait">
          <MotionBox
            key={label}
            className="flex"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {label.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="text-[15px] font-medium tracking-wide text-zinc-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.07,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </MotionBox>
        </AnimatePresence>
      </Box>
    </Stack>
  );
}

export default function MessageList() {
  const bottomRef = useRef<HTMLDivElement>(null);
  const { messages, isLoading } = useSelector((state: RootState) => state.message);
  const { selectedConversation } = useSelector(
    (state: RootState) => state.conversation
  );
  const dispatch = useDispatch();

  useEffect(() => {
    requestAnimationFrame(() => {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    });
  }, [messages.length, isLoading]);

  useEffect(() => {
    if (selectedConversation?.title === "New Chat") return;
    const get = async () => {
      const data = await getMessages(selectedConversation?._id ?? "");
      dispatch(setMessages(data));
      const latestArtifactMessage = [...data]
        .reverse()
        .find((msg) => msg.artifacts && msg.artifacts.length > 0);

      if (latestArtifactMessage?.artifacts) {
        dispatch(setArtifacts(latestArtifactMessage.artifacts));
      }
    };
    get();
  }, [selectedConversation?._id, selectedConversation?.title, dispatch]);

  return (
    <Box className="flex-1 overflow-y-auto px-6 py-6 space-y-5 bg-white min-h-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {messages.length === 0 && !isLoading ? (
        <Stack className="h-full items-center justify-center gap-5 text-center">
          <Box className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center shadow-inner mb-1">
            <Box className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-950 flex items-center justify-center shadow-md">
              <span className="text-white text-lg font-bold">T</span>
            </Box>
          </Box>
          <Stack className="gap-1.5">
            <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
              THINK-AI
            </h1>
            <h3 className="text-[17px] font-semibold text-zinc-600 tracking-tight">
              How can I help you?
            </h3>
            <p className="text-[15px] text-zinc-500 max-w-[300px] leading-relaxed">
              Ask me anything — code, ideas, explanations, or just a quick question.
            </p>
          </Stack>
          <Stack direction="row" className="flex-wrap justify-center gap-2 mt-1">
            {["Write a Netflix clone", "Explain Redis", "Build a dashboard"].map(
              (s) => (
                <button
                  key={s}
                  className="text-[14px] text-zinc-600 bg-zinc-50 border border-zinc-200 px-4 py-2 rounded-lg hover:bg-zinc-100 hover:text-zinc-900 transition-colors duration-150 cursor-pointer"
                >
                  {s}
                </button>
              )
            )}
          </Stack>
        </Stack>
      ) : (
        <>
          {messages.map((msg, i) => (
            <MotionBox
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <MessageBubble
                role={msg.role}
                content={msg.content}
                images={msg?.images || []}
              />
            </MotionBox>
          ))}

          {isLoading && (
            <MotionBox
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <GeneratingIndicator />
            </MotionBox>
          )}
        </>
      )}
      <Box ref={bottomRef} />
    </Box>
  );
}
