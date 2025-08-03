import axiosInstance from "./axiosInstance";

export const getBanners = async()=>{
    try{
        const response = await axiosInstance.get('banners/');
        return response.data;
    }catch(error){
        console.error("error fetching banner",error);
        throw error;
    }
    
}