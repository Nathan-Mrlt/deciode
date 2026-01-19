import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { resetUser } from "@/store/store";

export const useAuth = () => {
  const user = useSelector((state) => state.user.value);

  const dispatch = useDispatch();

  const logout = () => dispatch(resetUser());

  return { ...user, logout };
};
