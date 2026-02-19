import api from "./axios";

export const createProduct = (data) => {
  return api.post("/products", data);
};

export const getProducts = (params) => {
  return api.get("/products", { params });
};

export const deleteProduct = (id) => {
  return api.delete(`/products/${id}`);
};
