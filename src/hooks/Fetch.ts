import axios from "axios";

const apiUrl = "https://dummyjson.com/";

export const Fetch = axios.create({
  baseURL: apiUrl,
});

// import axios from "axios";

// const apiUrl = "http://localhost:1337/api";
// const apiKey = process.env.NEXT_PUBLIC_REST_API_KEY;

// export const fetchData = axios.create({
//   baseURL: apiUrl,
//   headers: {
//     Authorization: `Bearer ${apiKey}`,
//   },
// });
