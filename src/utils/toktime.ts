

export function settoken(token:string){
   const obj={
     token:token,
     time:Date.now()+1000*60*60*2
   }
   localStorage.setItem('tokenInfo',JSON.stringify(obj))
}
export function gettoken(){
    const str=localStorage.getItem('tokenInfo')
    if (!str) return null
    else{
      const{token}=JSON.parse(str)
      return token
    }
}
export function timeouttoken(){
  const str=localStorage.getItem('tokenInfo')
  if(!str) return
  const {time} = JSON.parse(str)
  if(Date.now()>time){
      localStorage.removeItem('tokenInfo')
  }
}
export function removetoken(){
  const str=localStorage.getItem('tokenInfo')
  if(!str) return
  else localStorage.removeItem('tokenInfo')
}