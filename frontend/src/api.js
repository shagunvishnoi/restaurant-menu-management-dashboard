import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchDishes = () => axios.get(API_URL);

export const toggleDishPublished = (dishId) =>
  axios.patch(`${API_URL}/${dishId}/toggle`);