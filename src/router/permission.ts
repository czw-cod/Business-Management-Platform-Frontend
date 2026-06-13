import {router} from '../router/index'
import  nprogress from 'nprogress'
import "nprogress/nprogress.css"
// import { reqLogin } from '../api/user'
import { get_usermessage,remove_usermessage,timeout_usermessage } from '../utils/set_usermessage'
import { gettoken,removetoken,timeouttoken } from '../utils/toktime'
import { ElMessage } from 'element-plus'
import { storeToRefs } from 'pinia'
import refresh from '../store/route_refresh'
router.beforeEach(async(to,_from,next)=>{
     nprogress.start();
     timeout_usermessage()
     timeouttoken()
     const token=gettoken()
     const userInfo=get_usermessage()
     if(to.path=='/login') next()
     else if(!userInfo||!token){
        ElMessage.error('您已登录超时，请重新登录！')
        next({path:'/login'})
        removetoken()
        remove_usermessage()
     }
     
     if(token){
         //通过http自动发送后端生成的sessionid给后端防止黑客使用token攻击
      //   if(to.path=='/layout'){
      //       const result:any=await reqLogin({
      //          username:'czw',
      //          password:'111111'
      //       })
      //        if(result.code==200) next()
      //        else{
      //           remove_usermessage()
      //           removetoken()
      //           next({path:'/login'})
      //        }
      //    }
         next()
      }
     else{
        next({path: '/login',query:{redirect:to.path}})
     }

     //首页是否展示管理员信息
    const {is_refresh,homevision}=storeToRefs(refresh())

     if(to.path=='/home'){
      homevision.value=true
     }
     else{
      homevision.value=false
      is_refresh.value=true
     }
})

router.afterEach(()=>{
    nprogress.done()
})
