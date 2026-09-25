import Api from "./Api";

export async function getAllUsers() {
  const response = await Api.get("/users");
  return response.data;
}

export async function getUserById(id) {
  const response = await Api.get(`/users/${id}`);
  return response.data;
}

export async function updateUser(id, data) {
  const response = await Api.patch(`/users/${id}`, data);
  return response.data;
}

export async function deleteUser(id) {
  const response = await Api.delete(`/users/${id}`);
  return response.data;
}