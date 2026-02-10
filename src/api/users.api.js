import api from "./axios";

export const fetchUsers = async ({ limit = 10, skip = 0 } = {}) => {
  const res = await api.get(`/users?limit=${limit}&skip=${skip}`);
  return res.data.users; // ✅ ARRAY
};
