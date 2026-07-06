import Editor from "@monaco-editor/react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  Eye,
  PanelRightClose,
  PanelRightOpen,
  X,
} from "lucide-react";
import { useState } from "react";
import { FiCode } from "react-icons/fi";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import type { Artifact } from "../types";
import { detectLanguage } from "../utils/detectLanguage";

interface ArtifactPanelContentProps {
  artifact: Artifact;
  tab: "code" | "preview";
  setTab: (tab: "code" | "preview") => void;
  activeFile: number;
  setActiveFile: (index: number) => void;
  copied: boolean;
  onCopy: () => void;
  canPreview: boolean;
  previewDoc: string;
  fileContent: string;
  fileName: string;
  onClose?: () => void;
  onCollapse?: () => void;
}

const MotionBox = motion.create(Box);

function ArtifactPanelContent({
  artifact,
  tab,
  setTab,
  activeFile,
  setActiveFile,
  copied,
  onCopy,
  canPreview,
  previewDoc,
  fileContent,
  fileName,
  onClose,
  onCollapse,
}: ArtifactPanelContentProps) {
  return (
    <Stack className="panel-surface surface-content h-full">
      <Stack
        direction="row"
        className="h-14 px-4 border-b border-zinc-300/60 items-center gap-3 shrink-0"
      >
        <button
          onClick={onClose ?? onCollapse}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer shrink-0"
        >
          {onClose ? <X size={16} /> : <PanelRightClose size={16} />}
        </button>

        <Stack direction="row" className="items-center gap-2 flex-1 min-w-0">
          <Box className="flex items-center justify-center w-7 h-7 rounded-md bg-gradient-to-br from-zinc-700 to-zinc-950 border border-zinc-600/30 shrink-0 shadow-sm">
            <FiCode className="text-white" size={13} />
          </Box>
          <h2 className="text-[15px] font-medium text-zinc-900 truncate">
            {artifact.title}
          </h2>
        </Stack>

        <Stack direction="row" className="items-center gap-1 shrink-0">
          {tab === "code" && (
            <button
              onClick={onCopy}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] font-medium text-zinc-600 hover:text-zinc-900 hover:bg-white/50 rounded-lg transition-colors duration-150 bg-transparent border-none cursor-pointer"
            >
              {copied ? (
                <Check size={13} className="text-green-700" />
              ) : (
                <Copy size={13} />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          )}

          {canPreview && (
            <Stack
              direction="row"
              className="items-center gap-1 bg-white/50 border border-zinc-300/70 p-1 rounded-lg"
            >
              <button
                onClick={() => setTab("code")}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-[13px] font-medium rounded-md transition-colors duration-150 border-none cursor-pointer
                  ${tab === "code" ? "bg-gradient-to-br from-zinc-800 to-zinc-950 text-white shadow-sm" : "text-zinc-600 hover:text-zinc-900 bg-transparent"}`}
              >
                <Code2 size={12} /> Code
              </button>
              <button
                onClick={() => setTab("preview")}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-[13px] font-medium rounded-md transition-colors duration-150 border-none cursor-pointer
                  ${tab === "preview" ? "bg-gradient-to-br from-zinc-800 to-zinc-950 text-white shadow-sm" : "text-zinc-600 hover:text-zinc-900 bg-transparent"}`}
              >
                <Eye size={12} /> Preview
              </button>
            </Stack>
          )}
        </Stack>
      </Stack>

      <AnimatePresence>
        {tab === "code" && (
          <MotionBox
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className="flex border-b border-zinc-300/60 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0"
          >
            {artifact.files?.map((f, index) => (
              <button
                key={f.name}
                onClick={() => setActiveFile(index)}
                className={`px-4 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 border-r border-zinc-300/40 relative cursor-pointer bg-transparent border-t-0 border-l-0
                  ${activeFile === index ? "text-zinc-900" : "text-zinc-600 hover:text-zinc-800"}`}
              >
                {f.name}
                {activeFile === index && (
                  <motion.div
                    layoutId="filetab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-zinc-700 to-zinc-950 rounded-t-full"
                  />
                )}
              </button>
            ))}
          </MotionBox>
        )}
      </AnimatePresence>

      <Box className="flex-1 overflow-hidden bg-white/30 min-h-0">
        <AnimatePresence mode="wait">
          {tab === "preview" && canPreview ? (
            <MotionBox
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full h-full"
            >
              <iframe
                title="preview"
                sandbox="allow-scripts"
                srcDoc={previewDoc}
                className="w-full h-full bg-white border-0"
              />
            </MotionBox>
          ) : (
            <MotionBox
              key={`code-${activeFile}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full h-full"
            >
              <Editor
                theme="vs"
                language={detectLanguage(fileName)}
                value={fileContent}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 15,
                  wordWrap: "on",
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                  padding: { top: 16 },
                  lineNumbers: "on",
                  renderLineHighlight: "none",
                }}
              />
            </MotionBox>
          )}
        </AnimatePresence>
      </Box>
    </Stack>
  );
}

export default function ArtifactPanel() {
  const [tab, setTab] = useState<"code" | "preview">("code");
  const [activeFile, setActiveFile] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const { artifacts } = useSelector((state: RootState) => state.message);
  const artifact = artifacts?.[0];

  if (!artifact) return null;

  const file = artifact?.files?.[activeFile];
  const htmlFile = artifact?.files?.find((f) => f.name === "index.html");
  const cssFile = artifact?.files?.find((f) => f.name === "style.css");
  const jsFile = artifact?.files?.find((f) => f.name === "script.js");
  const canPreview = Boolean(htmlFile);

  const previewDoc = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<style>${cssFile?.content || ""}</style>
</head>
<body>
${htmlFile?.content || ""}
<script>${jsFile?.content || ""}</script>
</body>
</html>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(file?.content || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const panelProps = {
    artifact,
    tab,
    setTab,
    activeFile,
    setActiveFile,
    copied,
    onCopy: handleCopy,
    canPreview,
    previewDoc,
    fileContent: file?.content || "",
    fileName: file?.name || "",
  };

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-24 right-4 z-40 flex items-center gap-2 px-4 py-2.5 rounded-xl btn-primary text-white text-[14px] font-medium shadow-lg shadow-black/15 border-none cursor-pointer transition-all duration-150"
      >
        <FiCode size={13} />
        View Code
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <MotionBox
              key="mob-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
            />
            <MotionBox
              key="mob-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden fixed inset-y-0 right-0 z-50 w-[88vw] max-w-[420px] border-l border-zinc-300/70 overflow-hidden panel-surface"
            >
              <ArtifactPanelContent
                {...panelProps}
                onClose={() => setMobileOpen(false)}
              />
            </MotionBox>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {!collapsed ? (
          <MotionBox
            key="open"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "clamp(340px, 38%, 680px)", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="hidden lg:flex h-full border-l border-zinc-300/70 flex-col overflow-hidden shrink-0 panel-surface"
          >
            <ArtifactPanelContent
              {...panelProps}
              onCollapse={() => setCollapsed(true)}
            />
          </MotionBox>
        ) : (
          <MotionBox
            key="collapsed"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 48, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="hidden lg:flex h-full border-l border-zinc-300/70 panel-surface flex-col items-center py-4 gap-3 shrink-0"
          >
            <button
              onClick={() => setCollapsed(false)}
              className="relative z-10 flex items-center justify-center w-8 h-8 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-white/50 transition-colors duration-150 bg-transparent border-none cursor-pointer"
            >
              <PanelRightOpen size={16} />
            </button>
            <Box className="relative z-10 flex-1 flex items-center justify-center">
              <p
                className="text-[12px] font-medium text-zinc-500 tracking-widest uppercase whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {artifact.title}
              </p>
            </Box>
          </MotionBox>
        )}
      </AnimatePresence>
    </>
  );
}
