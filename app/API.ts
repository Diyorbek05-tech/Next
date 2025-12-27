import axios from "axios";
import { Product } from "./types";

const api = axios.create({
    baseURL: "https://dummyjson.com",
});

export const fetchProducts = async (): Promise<Product[]> => {
    const response =  await api.get<{products: Product[]}>("/products");
    return response.data.products;
}