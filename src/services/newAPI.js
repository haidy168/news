import axios from "axios";

const newsApi = axios.create({
  baseURL: "https://ok.surf/api/v1/cors",
});

export const getNews = async () => {
  const response = await newsApi.get("/news-feed");

  return response.data;
};