import api from "./axios.js";

export const fetchRevenue = async () => {
  const res = await api.get("/carts");
  return res.data.carts;
};
