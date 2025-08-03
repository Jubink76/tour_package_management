    import axiosInstance from "./axiosInstance";

    export const enquiryApi = async(formData) =>{
        const response = await axiosInstance.post('/enquiries/',formData)
        return response.data;
    };