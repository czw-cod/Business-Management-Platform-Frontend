import axios from "axios";
const real_request=axios.create({
    baseURL:import.meta.env.VITE_APP_BASE_API,
    timeout:5000
})
real_request.interceptors.request.use((config)=>{
         return config
})

real_request.interceptors.response.use((response)=>{
     return response.data
},(error)=>{
    return Promise.reject(error)
})
export default real_request