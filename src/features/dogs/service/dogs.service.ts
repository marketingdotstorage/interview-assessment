import apiClient from "@/api/api";
import { Breed } from "../types/dogs.types";

export const fetchBreeds = async (): Promise<Breed[]> => {
  const res = await apiClient.get("https://dogapi.dog/api/v2/breeds", {
    params: {
      "page[number]": 1,
    },
  });

  return res.data.data;
};
