import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import axios from "axios";
import {
  Code2,
  FileText,
  Globe,
  Image as ImageIcon,
  MessageSquare,
  Mic,
  MicOff,
  Paperclip,
  Presentation,
  Send,
  Square,
  X,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendPrompt } from "../features/agent.api";
import {
  createConversation,
  updateConversations,
} from "../features/conversation.api";
import {
  addConversation,
  setConvTitle,
  setSelectedConversation,
} from "../redux/conversation.slice";
import { addMessage, setArtifacts, setIsLoading } from "../redux/message.slice";
import type { RootState } from "../redux/store";
import type { AgentId, BannerState } from "../types";

interface ChatInputProps {
  setBanner: React.Dispatch<React.SetStateAction<BannerState>>;
}

interface AgentOption {
  id: AgentId;
  icon: LucideIcon;
  label: string;
}

const placeholders: Record<AgentId, string> = {
  auto: "Ask THINK-AI...",
  chat: "Chat with THINK-AI...",
  coding: "Describe the software you want...",
  pdf: "Generate a PDF about...",
  ppt: "Create a presentation about...",
  image: "Describe the image...",
  search: "Search the web...",
};

const agents: AgentOption[] = [
  { id: "auto", icon: Zap, label: "Auto" },
  { id: "chat", icon: MessageSquare, label: "Chat" },
  { id: "coding", icon: Code2, label: "Coding" },
  { id: "pdf", icon: FileText, label: "PDF" },
  { id: "ppt", icon: Presentation, label: "PPT" },
  { id: "image", icon: ImageIcon, label: "Image" },
  { id: "search", icon: Globe, label: "Search" },
];

export default function ChatInput({ setBanner }: ChatInputProps) {
  const [selectedAgent, setSelectedAgent] = useState<AgentId>("auto");
  const [value, setValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const dispatch = useDispatch();
  const { selectedConversation } = useSelector(
    (state: RootState) => state.conversation
  );
  const { isLoading } = useSelector((state: RootState) => state.message);
  const fileRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      setValue(transcript);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const toggleMic = () => {
    if (!recognitionRef.current) {
      alert("Speech Recognition not supported");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleSend = async () => {
    const prompt = value.trim();
    if (!prompt) return;

    dispatch(setIsLoading(true));

    try {
      let conversation = selectedConversation;

      if (!conversation) {
        const newConversation = await createConversation();
        dispatch(addConversation(newConversation));
        dispatch(setSelectedConversation(newConversation));
        conversation = newConversation;
      }

      if (conversation.title === "New Chat") {
        await updateConversations(conversation._id, prompt.slice(0, 40));
        dispatch(
          setConvTitle({
            conversationId: conversation._id,
            title: prompt.slice(0, 40),
          })
        );
      }

      dispatch(addMessage({ role: "user", content: prompt }));
      setValue("");

      const formData = new FormData();
      formData.append("conversationId", conversation._id);
      formData.append("prompt", prompt);
      formData.append("agent", selectedAgent);

      if (selectedFile) {
        formData.append("file", selectedFile);
      }

      setSelectedFile(null);

      const data = await sendPrompt(formData);
      console.log(data);
      dispatch(
        addMessage({
          role: "assistant",
          content: data.answer,
          images: data.images,
        })
      );

      console.log(data);

      if (data.artifacts) {
        dispatch(setArtifacts(data.artifacts));
      }
    } catch (error) {
      const axiosError = axios.isAxiosError(error) ? error : null;
      setBanner({
        open: true,
        title:
          (axiosError?.response?.data as { title?: string })?.title ||
          "Something went wrong",
        message:
          (axiosError?.response?.data as { message?: string })?.message ||
          "Please try again.",
      });
    } finally {
      dispatch(setIsLoading(false));
    }
  };

  return (
    <Box className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-zinc-200 bg-white shrink-0">
      <Stack className="gap-2 bg-zinc-50 border border-zinc-200 rounded-2xl px-4 pt-3.5 pb-3 shadow-sm">
        <Stack direction="row" className="w-[80%] gap-2 pr-2 flex-wrap">
          {agents.map((agent) => {
            const Icon = agent.icon;
            const isActive = selectedAgent === agent.id;

            return (
              <button
                key={agent.id}
                onClick={() => setSelectedAgent(agent.id)}
                className={`
            flex-shrink-0
            inline-flex
            items-center
            gap-1.5
            px-3
            py-2
            rounded-full
            text-sm
            font-medium
            border
            transition-all
            cursor-pointer
            ${
              isActive
                ? "btn-primary text-white border-transparent shadow-sm"
                : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-100"
            }
          `}
              >
                <Icon
                  size={15}
                  className={isActive ? "text-white" : "text-zinc-500"}
                />
                {agent.label}
              </button>
            );
          })}
        </Stack>

        {selectedFile && (
          <Box className="my-3">
            <Stack
              direction="row"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2"
            >
              {selectedFile.type === "application/pdf" ? (
                <FileText size={16} className="text-zinc-700" />
              ) : (
                selectedFile?.type.startsWith("image/") && (
                  <img
                    src={URL.createObjectURL(selectedFile)}
                    className="h-10 w-10 rounded-xl object-cover mt-3"
                    alt={selectedFile.name}
                  />
                )
              )}

              <Box>
                <p className="text-sm text-zinc-900">{selectedFile.name}</p>
                <p className="text-xs text-zinc-500">
                  {Math.ceil(selectedFile.size / 1024)} KB
                </p>
              </Box>

              <button
                onClick={() => {
                  setSelectedFile(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="ml-2 bg-transparent border-none cursor-pointer"
              >
                <X size={14} className="text-zinc-400 hover:text-zinc-900" />
              </button>
            </Stack>
          </Box>
        )}

        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholders[selectedAgent]}
          rows={3}
          disabled={isLoading}
          className="w-full bg-transparent outline-none resize-none text-[16px] text-zinc-900 placeholder:text-zinc-400 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50 border-0 p-0"
        />

        <Stack direction="row" className="items-center justify-between">
          <Stack direction="row" className="items-center gap-1">
            <input
              ref={fileRef}
              type="file"
              hidden
              accept=".pdf,image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setSelectedFile(file);
                }
              }}
            />
            <button
              className="flex items-center justify-center w-8 h-8 rounded-lg text-zinc-500 hover:text-zinc-700 hover:bg-zinc-100 border border-transparent hover:border-zinc-200 transition-all duration-150 bg-transparent cursor-pointer"
              onClick={() => fileRef.current?.click()}
            >
              <Paperclip size={14} />
            </button>
            <button
              onClick={toggleMic}
              className={`
flex items-center justify-center w-8 h-8 rounded-lg transition-all cursor-pointer border-none
${
  isListening
    ? "bg-red-500 text-white"
    : "text-zinc-500 hover:bg-zinc-100 bg-transparent"
}
`}
            >
              {isListening ? <MicOff size={14} /> : <Mic size={14} />}
            </button>
          </Stack>

          <button
            onClick={handleSend}
            disabled={!isLoading && !value.trim()}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150
              ${
                isLoading
                  ? "btn-primary text-white"
                  : value.trim()
                    ? "btn-primary text-white"
                    : "bg-zinc-100 text-zinc-400 cursor-not-allowed"
              }`}
          >
            {isLoading ? <Square size={12} fill="currentColor" /> : <Send size={14} />}
          </button>
        </Stack>
      </Stack>

      <p className="text-center text-xs text-zinc-400 mt-2.5">
        THINK-AI can make mistakes. Verify important info.
      </p>
    </Box>
  );
}
