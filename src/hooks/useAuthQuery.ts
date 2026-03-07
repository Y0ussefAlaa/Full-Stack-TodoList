import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../config/axios.config";
import type { AxiosRequestConfig } from "axios";

interface IProps {
  queryKey: string[];
  endpoint: string;
  config?: AxiosRequestConfig;
}

const useAuthQuery = ({ queryKey, endpoint, config }: IProps) => {
  return useQuery({
    queryKey,
    queryFn: async () => {
      const { data } = await axiosInstance.get(endpoint, config);
      return data;
    },
  });
};

export default useAuthQuery;
