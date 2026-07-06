import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { useEffect } from "react";

const MotionBox = motion.create(Box);

interface AIBannerProps {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function AIBanner({ open, title, message, onClose }: AIBannerProps) {
  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <MotionBox
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed top-5 left-1/2 -translate-x-1/2 z-[999] w-[92%] max-w-xl"
        >
          <Box className="rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-black/5 overflow-hidden">
            <Box className="h-1 bg-zinc-900" />

            <Stack direction="row" className="items-start gap-4 p-5">
              <Box className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center shrink-0">
                <AlertTriangle size={20} className="text-zinc-700" />
              </Box>

              <Stack className="flex-1">
                <h3 className="text-zinc-900 font-semibold text-base">{title}</h3>
                <p className="mt-1 text-zinc-500 text-[15px] leading-6">{message}</p>
              </Stack>

              <button
                onClick={onClose}
                className="text-zinc-400 hover:text-zinc-900 bg-transparent border-none cursor-pointer p-0"
              >
                <X size={18} />
              </button>
            </Stack>
          </Box>
        </MotionBox>
      )}
    </AnimatePresence>
  );
}
