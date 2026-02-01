import axiosConfig from "./AxiosConfig";
import { BaseUrl } from "./BaseUrl";

export const addResumeAPI = async (reqBody)=>{
    return await axiosConfig('post',`${BaseUrl}/resumeDatas`, reqBody)
}

export const getResumeAPI = async() =>{
    return await axiosConfig('get', `${BaseUrl}/resumeDatas`,"")
}

export const deleteResumeAPI = async(id)=>{
    return await axiosConfig('delete', `${BaseUrl}/resumeDatas/${id}`, {})
}

export const editResumeApi = async(id,reqBody) =>{
    return await axiosConfig('patch', `${BaseUrl}/resumeDatas/${id}`,reqBody)
}