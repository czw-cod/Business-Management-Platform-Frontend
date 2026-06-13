import axios from "axios";
const real_request=axios.create({
    baseURL:"https://business-management-platform-backen.vercel.app",
    withCredentials: true,  //通过http自动发送sessionid给后端防止黑客使用token攻击（sessionid区别于token，它是唯一的，而且黑客拿不到，
    // 其中sessionid是后端写的，通过响应头 Set-Cookie 把它发给浏览器，自动保存这个 Cookie（HttpOnly，前端看不见、拿不到））
    timeout:15000
})
real_request.interceptors.request.use((config)=>{
    const token_obj=localStorage.getItem('tokenInfo')
    if(token_obj==null){
        return config;
    }
    else{
        const {token}=JSON.parse(token_obj)
        config.headers.token=token
        return config
    }
})

real_request.interceptors.response.use((response)=>{
     return response.data
},(error)=>{
    return Promise.reject(error)
})
export default real_request