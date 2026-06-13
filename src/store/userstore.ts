import { defineStore } from "pinia";
import { reqLogin} from "../api/user";
import { settoken } from "../utils/toktime";
import { ElMessage } from 'element-plus'
import { routes } from "../router";
import time from "../utils/time";
import {set_usermessage} from "../utils/set_usermessage";
const userstore=defineStore('user',() =>{
   async function userLogin(data:object){
    try{
        let result:any=await reqLogin(data)
        let nowtime=time()
        if(result.code==200){
           settoken(result.data.token)
           set_usermessage({
            username:result.data.username,
            headimg:"https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif"
           })
           ElMessage.success(`Hi,${nowtime}`)
        }
        else{
         ElMessage.error(result.message)
        }
    }catch(error:any){
       console.log("登录错误:", error)
       ElMessage.error("登录失败：" + (error.message || "未知错误"))
    }
   }
   const route=routes
   return {userLogin,route}
})
export default userstore

