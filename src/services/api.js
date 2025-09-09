import axios from "axios";

export const fetchBreeds = async () => {
  const response = await axios.get("https://dogapi.dog/api/v2/breeds");
  return response.data.data;
};