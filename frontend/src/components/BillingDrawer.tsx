import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { AnimatePresence, motion } from "framer-motion";
import { Crown, X, Zap } from "lucide-react";
import { useSelector } from "react-redux";
import { createOrder } from "../features/billing.api";
import type { RootState } from "../redux/store";
import api from "../utils/axios";

const MotionBox = motion.create(Box);

interface BillingDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function BillingDrawer({ open, onClose }: BillingDrawerProps) {
  const { userData } = useSelector((state: RootState) => state.user);

  const handleUpgrade = async (plan: string) => {
    try {
      const data = await createOrder(plan);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "THINK-AI",
        description: `${data.plan.name} Plan`,
        order_id: data.order.id,
        handler: async (response: Record<string, string>) => {
          try {
            const { data: verifyData } = await api.post(
              "/api/billing/verify-payment",
              response
            );
            console.log(verifyData);
          } catch (error) {
            console.log(error);
          }
        },
        theme: {
          color: "#18181b",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.log(error);
    }
  };

  console.log(
    ((userData?.credits || 0) / (userData?.totalCredits || 1)) * 100
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <MotionBox
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 z-40"
          />

          <MotionBox
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25 }}
            className="fixed right-0 top-0 z-50 h-screen w-[380px] bg-white border-l border-zinc-200 shadow-2xl flex flex-col"
          >
            <Stack
              direction="row"
              className="items-center justify-between p-5 border-b border-zinc-200"
            >
              <Box>
                <h2 className="text-zinc-900 text-lg font-semibold">Billing</h2>
                <p className="text-zinc-500 text-sm">Plans & Credits</p>
              </Box>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center border-none cursor-pointer"
              >
                <X size={18} className="text-zinc-600" />
              </button>
            </Stack>

            <Box className="p-5">
              <Box className="rounded-xl bg-zinc-50 border border-zinc-200 p-4">
                <Stack direction="row" className="justify-between items-center">
                  <Box>
                    <p className="text-zinc-500 text-sm">Current Plan</p>
                    <h3 className="text-zinc-900 text-xl font-bold">
                      {userData?.plan ?? "Pro"}
                    </h3>
                  </Box>
                  <Crown className="text-zinc-700" />
                </Stack>

                <Box className="mt-5">
                  <Stack direction="row" className="justify-between text-xs text-zinc-500 mb-2">
                    <span>Credits</span>
                    <span>
                      {userData?.credits || 0}/{userData?.totalCredits || 0}
                    </span>
                  </Stack>

                  <Box className="h-2 rounded-full bg-zinc-200 overflow-hidden">
                    <Box
                      className="h-full bg-zinc-900 transition-all duration-500"
                      style={{
                        width: `${
                          ((userData?.credits || 0) /
                            (userData?.totalCredits || 1)) *
                          100
                        }%`,
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>

            <Stack className="px-5 flex-1 overflow-auto gap-4">
              <Box className="rounded-xl border border-zinc-200 p-4">
                <h3 className="text-zinc-900 font-semibold">Starter</h3>
                <p className="text-zinc-900 text-2xl font-bold mt-2">₹199</p>
                <p className="text-zinc-500 text-sm mt-1">500 Credits</p>
                <button
                  className="mt-4 w-full rounded-lg bg-zinc-900 hover:bg-zinc-800 py-2 text-white border-none cursor-pointer"
                  onClick={() => handleUpgrade("starter")}
                >
                  Upgrade
                </button>
              </Box>

              <Box className="rounded-xl border-2 border-zinc-900 p-4 relative">
                <span className="absolute right-3 top-3 text-xs bg-zinc-900 px-2 py-1 rounded-full text-white">
                  Popular
                </span>

                <h3 className="text-zinc-900 font-semibold flex items-center gap-2">
                  Pro
                  <Zap size={16} className="text-zinc-600" />
                </h3>

                <p className="text-zinc-900 text-2xl font-bold mt-2">₹499</p>
                <p className="text-zinc-500 text-sm mt-1">1000 Credits</p>
                <button
                  className="mt-4 w-full rounded-lg bg-zinc-900 hover:bg-zinc-800 py-2 text-white border-none cursor-pointer"
                  onClick={() => handleUpgrade("pro")}
                >
                  Upgrade
                </button>
              </Box>
            </Stack>

            <Box className="p-5 border-t border-zinc-200">
              <p className="text-xs text-zinc-400">
                Credits are used for Image, PDF, PPT and AI Generation.
              </p>
            </Box>
          </MotionBox>
        </>
      )}
    </AnimatePresence>
  );
}
