import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/user.slice";
import api from "../utils/axios";
import type { User } from "../types";

function useCurrentUser() {
  const dispatch = useDispatch();

  useEffect(() => {
    const get = async () => {
      try {
        const { data } = await api.get<{ user: User }>("/api/me");
        dispatch(setUserData(data.user));
      } catch (error) {
        console.log(error);
      }
    };
    get();
  }, [dispatch]);
}

export default useCurrentUser;
