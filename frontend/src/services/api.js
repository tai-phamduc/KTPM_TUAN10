import axios from 'axios';

const USER_SERVICE = 'http://localhost:8081/users';
const FOOD_SERVICE = 'http://localhost:8082/foods';
const ORDER_SERVICE = 'http://localhost:8083/orders';
const PAYMENT_SERVICE = 'http://localhost:8084/payments';

export const authApi = {
  register: (user) => axios.post(`${USER_SERVICE}/register`, user),
  login: (user) => axios.post(`${USER_SERVICE}/login`, user),
};

export const foodApi = {
  getAll: () => axios.get(FOOD_SERVICE),
};

export const orderApi = {
  create: (order) => axios.post(ORDER_SERVICE, order),
  getAll: () => axios.get(ORDER_SERVICE),
};

export const paymentApi = {
  process: (payment) => axios.post(PAYMENT_SERVICE, payment),
};
