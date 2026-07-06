import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { FiExternalLink, FiX } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  images: string[];
}

function MessageBubble({ role, content, images }: MessageBubbleProps) {
  const isUser = role === "user";
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState("");

  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode("");
    }, 2000);
  };

  const markdown = (content || "")
    .replace(/```review/gi, "```")
    .replace(/```text/gi, "```")
    .replace(/```[a-zA-Z0-9_-]+\s+id="[^"]*"/g, "```");

  const markdownComponents: Components = {
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="text-zinc-900 underline inline-flex items-center gap-1"
      >
        {children}
        <FiExternalLink size={11} />
      </a>
    ),

    img: ({ src }) => {
      if (!src) return null;

      return (
        <img
          src={src}
          loading="lazy"
          onClick={() => setLightboxSrc(src)}
          onError={(e) => e.currentTarget.remove()}
          className="w-40 h-28 rounded-xl object-cover cursor-pointer"
          alt=""
        />
      );
    },

    code({ className, children }) {
      console.log(children);
      const value = String(children)
        .replace(/^\s*```[^\n]*\n/, "")
        .replace(/\n```\s*$/, "")
        .trim();

      if (!className) {
        return (
          <code className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-800 not-prose">
            {value}
          </code>
        );
      }

      const language = className.replace("language-", "");

      return (
        <Box className="my-4 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 not-prose">
          <Stack
            direction="row"
            className="items-center justify-between bg-zinc-100 border-b border-zinc-200 px-4 py-2"
          >
            <span className="uppercase text-xs text-zinc-500">{language}</span>

            <button
              onClick={() => copyCode(value)}
              className="flex items-center gap-1 text-sm text-zinc-600 hover:text-zinc-900 bg-transparent border-none cursor-pointer"
            >
              {copiedCode === value ? (
                <>
                  <Check size={14} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} />
                  Copy
                </>
              )}
            </button>
          </Stack>

          <SyntaxHighlighter
            language={language}
            style={oneLight}
            wrapLongLines
            showLineNumbers
            customStyle={{
              margin: 0,
              padding: "16px",
              background: "#fafafa",
              fontSize: "14px",
            }}
          >
            {value}
          </SyntaxHighlighter>
        </Box>
      );
    },
  };

  return (
    <Box className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <Box
        className={`w-fit max-w-[92vw] md:max-w-[72%]
  px-4 py-3 rounded-2xl text-[16px]
  break-words overflow-hidden
  leading-relaxed
        ${
          isUser
            ? "bg-gradient-to-br from-zinc-800 to-zinc-950 text-white rounded-tr-sm shadow-sm"
            : "text-zinc-800 rounded-tl-sm"
        }`}
      >
        {images.length > 0 && (
          <Stack direction="row" className="flex-wrap gap-3 mt-4">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                loading="lazy"
                onClick={() => setLightboxSrc(img)}
                onError={(e) => e.currentTarget.remove()}
                className="w-40 h-28 rounded-xl object-cover border border-zinc-200 cursor-zoom-in hover:opacity-90 transition"
                alt=""
              />
            ))}
          </Stack>
        )}
        <Box
          className={
            isUser
              ? undefined
              : "prose prose-zinc prose-base prose-chat max-w-none prose-p:whitespace-pre-wrap prose-p:mb-3 prose-headings:font-semibold prose-a:no-underline prose-table:border prose-th:border prose-td:border prose-th:border-zinc-200 prose-td:border-zinc-200 prose-th:bg-zinc-50"
          }
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {markdown}
          </ReactMarkdown>
        </Box>
      </Box>

      {lightboxSrc && (
        <Box
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-black/40 rounded-full p-2 border-none cursor-pointer"
          >
            <FiX size={20} />
          </button>
          <img
            src={lightboxSrc}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[85vh] rounded-2xl border border-zinc-200 shadow-2xl object-contain"
            alt=""
          />
        </Box>
      )}
    </Box>
  );
}

export default MessageBubble;
