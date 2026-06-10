import {type ManagerInfo }from "../interface/userInfo";
export function set_usermessage(userobj:ManagerInfo){
    const userInfo={
        username:userobj.username,
        headimg:userobj.headimg,
        time:Date.now()+1000*60*60*2
    }
    const str=JSON.stringify(userInfo)  
    localStorage.setItem('userInfo',str)
}
export function get_usermessage(){
    const str=localStorage.getItem('userInfo')
    if(!str)  return null
    else{
       const userobj=JSON.parse(str)
       return userobj
    }
}
export function remove_usermessage(){
    const str=localStorage.getItem('userInfo')
    if(!str)  return
    else{
      localStorage.removeItem('userInfo')
    }
}
export function timeout_usermessage(){
   const str=localStorage.getItem('userInfo')
   if(!str)  return 
   else{
    const {time}=JSON.parse(str)
      if(Date.now()>time) localStorage.removeItem('userInfo') 
      else return 
   }
}