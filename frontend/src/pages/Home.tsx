import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { signInWithPopup } from "firebase/auth";
import { FaGoogle } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { auth, googleProvider } from "../../firebase";
import ArtifactPanel from "../components/ArtifactPanel";
import ChatArea from "../components/ChatArea";
import Sidebar from "../components/Sidebar";
import { setUserData } from "../redux/user.slice";
import type { RootState } from "../redux/store";
import type { User } from "../types";
import api from "../utils/axios";

function Home() {
  const { userData } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const login = async (token: string) => {
    try {
      const { data } = await api.post<{ user: User }>("/api/auth/login", {
        token,
      });
      dispatch(setUserData(data.user));
    } catch (error) {
      console.log(error);
    }
  };

  const handleGoogleLogin = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const token = await result.user.getIdToken();
    await login(token);
  };

  return (
    <Box className="h-screen flex bg-white text-zinc-900 overflow-hidden">
      <Sidebar />
      <ChatArea />
      <ArtifactPanel />

      {!userData && (
        <Box className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <Stack className="w-[360px] bg-white border border-zinc-200 rounded-2xl p-8 gap-5 shadow-xl shadow-black/5">
            <Stack className="items-center gap-3">
              <Box className="w-12 h-12 rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-950 flex items-center justify-center shadow-md">
                <span className="text-white text-xl font-bold">T</span>
              </Box>
              <Stack className="gap-1 text-center">
                <h2 className="text-xl font-semibold text-zinc-900 tracking-tight">
                  Welcome to THINK-AI
                </h2>
                <p className="text-[15px] text-zinc-500">
                  Please login to continue using the app.
                </p>
              </Stack>
            </Stack>

            <button
              onClick={handleGoogleLogin}
              className="btn-primary w-full flex items-center justify-center gap-3 py-3 rounded-xl text-[15px] font-medium text-white border-none transition-all duration-150 cursor-pointer"
            >
              <FaGoogle size={16} className="text-white" />
              Continue with Google
            </button>
          </Stack>
        </Box>
      )}
    </Box>
  );
}

export default Home;
