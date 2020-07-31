import Axios from "axios";

export const Request = Axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});

export const InstaRequest = Axios.create({
  baseURL: process.env.REACT_APP_INSTA_URL,
});
