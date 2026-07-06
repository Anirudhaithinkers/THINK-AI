import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import {
  CoinsIcon,
  LogOut,
  Menu,
  MessageSquare,
  PenSquare,
  Plus,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getConversations } from "../features/conversation.api";
import { getMessages } from "../features/message.api";
import {
  setConversations,
  setSelectedConversation,
} from "../redux/conversation.slice";
import { setArtifacts, setMessages } from "../redux/message.slice";
import type { RootState } from "../redux/store";
import type { Artifact, Conversation, User as AppUser } from "../types";
import api from "../utils/axios";
import { setUserData } from "../redux/user.slice";
import BillingDrawer from "./BillingDrawer";

function PanelIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
    </svg>
  );
}

interface CollapsedRailProps {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  userData: AppUser | null;
  onExpand: () => void;
  onCreateConversation: () => void;
  onSelectConversation: (conversation: Conversation) => void;
}

function CollapsedRail({
  conversations,
  selectedConversation,
  userData,
  onExpand,
  onCreateConversation,
  onSelectConversation,
}: CollapsedRailProps) {
  return (
    <Stack className="sidebar-surface hidden lg:flex flex-col items-center w-[56px] h-screen border-r py-4 gap-1 shrink-0">
      <button
        onClick={onExpand}
        className="flex items-center justify-center w-9 h-9 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer mb-1"
      >
        <PanelIcon />
      </button>

      <button
        onClick={onCreateConversation}
        className="flex items-center justify-center w-9 h-9 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer"
      >
        <Plus size={18} />
      </button>

      <Stack className="flex-1 flex-col items-center gap-1 overflow-y-auto w-full px-2 mt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {conversations.map((chat) => {
          const isActive = selectedConversation?._id === chat._id;
          return (
            <button
              key={chat._id}
              onClick={() => onSelectConversation(chat)}
              title={chat.title}
              className={`flex items-center justify-center w-9 h-9 rounded-xl transition-colors duration-150 border-none cursor-pointer
                ${isActive ? "bg-gradient-to-br from-zinc-800 to-zinc-950 text-white shadow-sm" : "bg-transparent text-zinc-600 hover:bg-white/50 hover:text-zinc-800"}`}
            >
              <MessageSquare size={16} />
            </button>
          );
        })}
      </Stack>

      <Box className="mt-auto">
        {userData && (
          <Box className="relative">
            {userData.avatar ? (
              <img
                src={userData.avatar}
                alt={userData.name}
                className="w-8 h-8 rounded-[8px] object-cover border-2 border-zinc-300/80"
              />
            ) : (
              <Box className="w-8 h-8 rounded-[8px] bg-white/40 flex items-center justify-center">
                <User size={15} className="text-zinc-600" />
              </Box>
            )}
            <span className="absolute -bottom-px -right-px w-2 h-2 bg-green-500 rounded-full border-[1.5px] border-[#e2e2e8] block" />
          </Box>
        )}
      </Box>
    </Stack>
  );
}

interface SidebarContentProps {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  userData: AppUser | null;
  hovered: string | null;
  imageError: boolean;
  onCollapse: () => void;
  onCloseMobile: () => void;
  onCreateConversation: () => void;
  onSelectConversation: (conversation: Conversation) => void;
  onHover: (id: string | null) => void;
  onImageError: () => void;
  onShowBilling: () => void;
  onLogout: () => void;
}

function SidebarContent({
  conversations,
  selectedConversation,
  userData,
  hovered,
  imageError,
  onCollapse,
  onCloseMobile,
  onCreateConversation,
  onSelectConversation,
  onHover,
  onImageError,
  onShowBilling,
  onLogout,
}: SidebarContentProps) {
  return (
    <Stack className="surface-content flex flex-col h-full">
      <Stack
        direction="row"
        className="items-center gap-2.5 px-4 py-4 border-b border-zinc-300/60"
      >
        <button
          onClick={onCollapse}
          className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer"
        >
          <PanelIcon />
        </button>

        <button
          onClick={onCloseMobile}
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer"
        >
          <X size={16} />
        </button>

        <Stack direction="row" className="items-center gap-2 flex-1 min-w-0">
          <Box className="w-8 h-8 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-950 flex items-center justify-center shadow-sm shrink-0">
            <span className="text-white text-[11px] font-bold tracking-tight">T</span>
          </Box>
          <span className="text-[18px] font-semibold text-zinc-900 tracking-tight truncate">
            THINK-AI
          </span>
        </Stack>

        <span className="text-[11px] font-semibold text-zinc-700 bg-white/50 border border-zinc-300/70 px-2.5 py-0.5 rounded-full tracking-wide uppercase">
          {userData?.plan ?? "pro"}
        </span>

        <button
          onClick={onCreateConversation}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer"
        >
          <PenSquare size={15} />
        </button>
      </Stack>

      <Box className="px-4 pt-4 pb-1">
        <button
          onClick={onCreateConversation}
          className="btn-primary w-full flex items-center justify-center gap-2 text-[15px] font-medium text-white rounded-xl py-[11px] border-none cursor-pointer transition-all duration-150"
        >
          <Plus size={16} />
          New Chat
        </button>
      </Box>

      {conversations.length === 0 ? (
        <Box className="px-5 pt-4 pb-1.5 text-[12px] font-semibold uppercase tracking-widest text-zinc-500">
          No recent conversations
        </Box>
      ) : (
        <p className="px-5 pt-4 pb-1.5 text-[12px] font-semibold uppercase tracking-widest text-zinc-500">
          Recents
        </p>
      )}

      <Stack className="flex-1 overflow-y-auto px-2.5 pb-2 gap-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {conversations.map((chat) => {
          const isActive = selectedConversation?._id === chat._id;
          const isHov = hovered === chat._id;
          return (
            <Stack
              key={chat._id}
              direction="row"
              onClick={() => onSelectConversation(chat)}
              onMouseEnter={() => onHover(chat._id)}
              onMouseLeave={() => onHover(null)}
              className={`items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150
                ${
                  isActive
                    ? "bg-white/70 border-zinc-300/80 shadow-sm"
                    : isHov
                      ? "bg-white/40 border-transparent"
                      : "bg-transparent border-transparent"
                }`}
            >
              <Box
                className={`flex items-center justify-center shrink-0 w-[30px] h-[30px] rounded-lg transition-colors duration-150
                ${isActive ? "bg-gradient-to-br from-zinc-800 to-zinc-950 text-white" : "bg-white/50 text-zinc-600"}`}
              >
                <MessageSquare size={14} />
              </Box>
              <p
                className={`text-[15px] font-medium truncate ${isActive ? "text-zinc-900" : "text-zinc-700"}`}
              >
                {chat.title}
              </p>
            </Stack>
          );
        })}
      </Stack>

      <Box className="mx-2.5 h-px bg-zinc-300/70" />

      <Box className="px-3.5 py-3.5">
        {userData ? (
          <Stack
            direction="row"
            className="items-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5 hover:bg-white/40 transition-colors duration-150"
          >
            <Box className="relative shrink-0">
              {!userData?.avatar || imageError ? (
                <Box className="w-9 h-9 rounded-[10px] bg-white/50 flex items-center justify-center">
                  <User size={16} className="text-zinc-600" />
                </Box>
              ) : (
                <img
                  src={userData.avatar}
                  alt={userData.name}
                  className="w-9 h-9 rounded-[10px] object-cover border-2 border-zinc-300/80"
                  onError={onImageError}
                />
              )}
              <span className="absolute -bottom-px -right-px w-[9px] h-[9px] bg-green-500 rounded-full border-2 border-[#e2e2e8] block" />
            </Box>
            <Stack className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-zinc-900 truncate">
                {userData.name}
              </p>
              <p className="text-[13px] text-zinc-600 mt-px">
                {userData.plan || "Free Plan"}
              </p>
            </Stack>
            <Stack direction="row" className="gap-1">
              <button
                onClick={onShowBilling}
                className="flex items-center justify-center w-8 h-8 rounded-[7px] border-none bg-transparent text-zinc-600 cursor-pointer hover:bg-white/50 hover:text-zinc-900 transition-all duration-150"
              >
                <CoinsIcon size={17} />
              </button>
              <button
                onClick={onLogout}
                className="flex items-center justify-center w-8 h-8 rounded-[7px] border-none bg-transparent text-zinc-500 cursor-pointer hover:bg-white/50 hover:text-zinc-800 transition-all duration-150"
              >
                <LogOut size={15} />
              </button>
            </Stack>
          </Stack>
        ) : (
          <Box className="px-1">
            <button className="w-full flex items-center justify-center gap-2 text-[15px] font-medium text-zinc-700 bg-white/50 border border-zinc-300/70 rounded-xl py-[11px] cursor-pointer hover:bg-white/70 transition-colors duration-150">
              Login
            </button>
          </Box>
        )}
      </Box>
    </Stack>
  );
}

export default function Sidebar() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { userData } = useSelector((state: RootState) => state.user);
  const { conversations, selectedConversation } = useSelector(
    (state: RootState) => state.conversation
  );
  const dispatch = useDispatch();
  const [showBilling, setShowBilling] = useState(false);

  const logout = async () => {
    try {
      await api.get("/api/auth/logout");
      dispatch(setUserData(null));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const data = await getConversations();
        dispatch(setConversations(data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchConversations();
  }, [userData?._id, dispatch]);

  const handleCreateConversation = () => {
    dispatch(setSelectedConversation(null));
    dispatch(setMessages([]));
    dispatch(setArtifacts([]));
    setMobileOpen(false);
  };

  const handleSelectConversation = async (conversation: Conversation) => {
    setMobileOpen(false);
    dispatch(setSelectedConversation(conversation));
    const messages = await getMessages(conversation._id);
    dispatch(setMessages(messages));
    dispatch(setArtifacts((messages as unknown as { artifacts: Artifact[] }).artifacts));
  };

  if (collapsed) {
    return (
      <CollapsedRail
        conversations={conversations}
        selectedConversation={selectedConversation}
        userData={userData}
        onExpand={() => setCollapsed(false)}
        onCreateConversation={handleCreateConversation}
        onSelectConversation={handleSelectConversation}
      />
    );
  }

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-3.5 left-4 z-50 flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-900 shadow-sm transition-colors duration-150 cursor-pointer"
      >
        <Menu size={16} />
      </button>

      {mobileOpen && (
        <Box
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        />
      )}

      <Box
        className={`
        sidebar-surface
        fixed lg:static inset-y-0 left-0 z-50
        w-[320px] h-screen shrink-0
        border-r
        transition-transform duration-250
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        <SidebarContent
          conversations={conversations}
          selectedConversation={selectedConversation}
          userData={userData}
          hovered={hovered}
          imageError={imageError}
          onCollapse={() => setCollapsed(true)}
          onCloseMobile={() => setMobileOpen(false)}
          onCreateConversation={handleCreateConversation}
          onSelectConversation={handleSelectConversation}
          onHover={setHovered}
          onImageError={() => setImageError(true)}
          onShowBilling={() => setShowBilling(true)}
          onLogout={logout}
        />
      </Box>

      <BillingDrawer open={showBilling} onClose={() => setShowBilling(false)} />
    </>
  );
}
