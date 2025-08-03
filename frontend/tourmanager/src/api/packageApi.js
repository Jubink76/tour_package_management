import axiosInstance from "./axiosInstance";

export const getPackages = async()=>{
    const response = await axiosInstance.get('packages/');
    return response.data;
}