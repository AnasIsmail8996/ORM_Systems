import axios from "axios";

const API = axios.create({
  baseURL: "https://fakestoreapi.com",
});

export const getCategories = () =>
  API.get("/products/categories");

export const getProductsByCategory = (category: string) =>
  API.get(`/products/category/${category}`);

export const getProductById = (id: string) =>
  API.get(`/products/${id}`);

export const getAllProducts = () => API.get("/products");

export const getProductBySearch = (query: string) => {
  return axios.get(`https://fakestoreapi.com/products?search=${query}`);
};