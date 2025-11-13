import { api } from "./api";

export const initialRegister = async (body: {
  name: string;
  email: string;
  enterprise: string;
  reason: string;
  networkId: string;
}) => {
  console.log("Base URL:", api.defaults.baseURL);
  console.log("Request body:", body);
  const { data } = await api.post("/register", body);
  return data;
};
