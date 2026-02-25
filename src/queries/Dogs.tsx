import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
interface Breed {
  id: string;
  type: string;
  attributes: {
    name: string;
    description: string;
    life: {
      max: number;
      min: number;
    };
    male_weight: {
      max: number;
      min: number;
    };
    female_weight: {
      max: number;
      min: number;
    };
    hypoallergenic: boolean;
  };
}

type GetBreedsResponse = Breed[];

export const useGetBreeds = () => {
  const getBreeds = (): Promise<GetBreedsResponse> => {
    return api
      .get("https://dogapi.dog/api/v2/breeds", {
        params: {
          "page[number]": 1,
        },
      })
      .then((res) => res.data.data);
  };

  return useQuery({ queryKey: ["breeds"], queryFn: () => getBreeds(), retry: 1 });
};
