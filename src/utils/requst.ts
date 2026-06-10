import axios from "axios";
let request=axios.create({
    baseURL:'http://localhost:8888/api',
    timeout:5000,
    withCredentials: true  //通过http自动发送sessionid给后端防止黑客使用token攻击（sessionid区别于token，它是唯一的，而且黑客拿不到，
    // 其中sessionid是后端写的，通过响应头 Set-Cookie 把它发给浏览器，自动保存这个 Cookie（HttpOnly，前端看不见、拿不到））
})
request.interceptors.request.use((config)=>{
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
request.interceptors.response.use((Response)=>{
     return Response.data;
},(error)=>{
    return Promise.reject(error);
}
)
export default request