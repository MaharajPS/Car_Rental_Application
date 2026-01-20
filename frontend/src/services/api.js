import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

export const getAllCars = () => API.get("/cars");
export const getCarById = (id) => API.get(`/cars/${id}`);
export const signup = (user) => API.post("/auth/signup", user);
export const login = (user) => API.post("/auth/login", user);

export const createStripeSession = (u, c, d) =>
  API.post(`/payment/create-session?userId=${u}&carId=${c}&daysBooked=${d}`);

export const confirmPayment = (sessionId) =>
  API.post(`/payment/confirm-payment?sessionId=${sessionId}`);

export const getUserBookings = (id) =>
  API.get(`/bookings/user/${id}`);

export const getOwnerCars = (ownerId) =>
  API.get(`/cars/owner/${ownerId}`);

export const addCar = (car) =>
  API.post("/cars", car);

export const deleteCar = (id) =>
  API.delete(`/cars/${id}`);

export const updateCar = (id, car) =>
  API.put(`/cars/${id}`, car);

export const getOwnerBookings = (ownerId) =>
  API.get(`/bookings/owner/${ownerId}`);
export const downloadInvoice = (bookingId) =>
  API.get(`/invoice/${bookingId}`, { responseType: "blob" });
// export const uploadCarImage = (file) => {
//   const formData = new FormData();
//   formData.append("file", file);

//   return API.post("/cars/upload-image", formData, {
//     headers: { "Content-Type": "multipart/form-data" }
//   });
// };


export default API;
