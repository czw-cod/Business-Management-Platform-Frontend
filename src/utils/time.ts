export default function time(){
   let message=''
   let time=new Date().getHours()
   if(time<=9) message='早上好！'
   else if(time>9&&time<=13)  message='中午好！'
   else if(time>13&&time<=17) message='下午好！'
   else message='晚上好！'
   return message
}