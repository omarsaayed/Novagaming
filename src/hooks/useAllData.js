import { useQuery } from "@tanstack/react-query";
import { getAllData } from "../Data/getAllData";

export const useAllData = () => {
  return useQuery({
    queryKey: ["all-data"],
    queryFn: getAllData,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const usePagesData = () => {
  return
}
