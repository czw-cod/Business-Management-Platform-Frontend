//统一管理项目用户相关的接口
import real_request from "../../utils/real_request"
enum API{
   LOGIN_URL="/user/login",    //登录地址（需要用户信息验证）
   USERINFO_URL="/user/info",  //登录地址（无需验证）
}


export const reqLogin=(data:object)=>{return real_request.post(API.LOGIN_URL,data)}

export const reqUserInfo=()=>{return real_request.get(API.USERINFO_URL)}