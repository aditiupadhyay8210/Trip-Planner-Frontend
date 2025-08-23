import axios from "axios";

const client = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URI,
    timeout: 10000,
});

export default client;
