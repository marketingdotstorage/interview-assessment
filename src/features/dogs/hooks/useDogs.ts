import { useQuery } from "@tanstack/react-query";
import { fetchBreeds } from "../service/dogs.service";

export const useDogs = () => {
  return useQuery({
    queryKey: ["dogs"],
    queryFn: () => fetchBreeds(),
  });
};
