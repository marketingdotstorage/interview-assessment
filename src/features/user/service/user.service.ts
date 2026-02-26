import apiClient from "@/api/api";
import { UsersResponse } from "../types/user.types";

export const fetchUsers = async (): Promise<UsersResponse> => {
  const res = await apiClient.get("https://randomuser.me/api/");

  return res.data;
};
