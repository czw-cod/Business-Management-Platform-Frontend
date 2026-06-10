import { createRouter, createWebHashHistory } from "vue-router";
import login from "../views/login/index.vue";
import error from "../views/404/index.vue";
// import home from "../views/home/index.vue"
import layout from "../views/layout/index.vue"
import screen from "../views/screen/index.vue"
import usermanage from "../views/permission/usermanage/index.vue"
import rolemanage from "../views/permission/rolemanage/index.vue"
import menumanage from "../views/permission/menumanage/index.vue"
import trademark from "../views/product/trademark/index.vue"
import attr from "../views/product/attr/index.vue"
import sku from "../views/product/sku/index.vue"
import spu from "../views/product/spu/index.vue"
import { gettoken,timeouttoken } from "../utils/toktime";
import { get_usermessage, timeout_usermessage } from "../utils/set_usermessage";
import { House, Menu, Platform, User, UserFilled,Lock, Goods, ShoppingCartFull, ChromeFilled, Calendar, Orange } from "@element-plus/icons-vue";
const routes= [
  {
    path: "/",
    redirect: () => {
      //看距离上次访问超时了没有
      timeouttoken()
      timeout_usermessage()
      // 看本地有没有 token
      const token = gettoken()
      const userInfo=get_usermessage()
      if (token&&userInfo) {
        return "/layout"// 有 token和用户信息 → 跳 layout
      } else {
        return "/login" // 没 token和用户信息 → 跳登录
      }
    },
    meta:{title:'根',hidden:true}
  },
  { path: "/login", name: "login", component: login,meta:{title:'登录',hidden:true} },
  {path:'/layout',name:'layout',component:layout,meta:{title:'欢迎来到硅谷管理平台',hidden:true}},
  { path: "/home", name: "home", component:layout,meta:{title:'首页',hidden:false,icon:House}},
  { path: "/404", name: "404", component: error,meta:{title:'错误页',hidden:true}},
  {path:'/screen',name:'screen',component:screen,meta:{title:'数据大屏',hidden:false,icon:Platform}},
  {path:'/permission',redirect:'/permission/usermanage',name:'permission',component:layout,meta:{title:'权限管理',hidden:false,icon:Lock},
   children:[{path:'/permission/usermanage',name:'usermanage',component:usermanage,meta:{title:'用户管理',hidden:false,icon:User}},
    {path:'/permission/rolemanage',name:'rolemanage',component:rolemanage,meta:{title:'角色管理',hidden:false,icon:UserFilled}},
    {path:'/permission/menumanage',name:'menumanage',component:menumanage,meta:{title:'菜单管理',hidden:false,icon:Menu}}]
  },
  {
    path:'/product',redirect:'/product/trademark',name:'product',component:layout,meta:{title:'商品管理',hidden:false,icon:Goods},
    children:[{path:'/product/trademark',name:'trademark',component:trademark,meta:{title:'品牌管理',hidden:false,icon:ShoppingCartFull}},
      {path:'/product/attr',name:'attr',component:attr,meta:{title:'属性管理',hidden:false,icon:ChromeFilled}},
      {path:'/product/spu',name:'spu',component:spu,meta:{title:'SPU管理',hidden:false,icon:Calendar}},
      {path:'/product/sku',name:'sku',component:sku,meta:{title:'SKU管理',hidden:false,icon:Orange}}]
  }
]
const router = createRouter({
  history: createWebHashHistory(),
  routes:routes,
  scrollBehavior() {
    return {
      left: 0,  // 水平滚动到 0（最左边）
      top: 0    // 垂直滚动到 0（最顶部）
    }
  }
});
export {routes}
export {router}
