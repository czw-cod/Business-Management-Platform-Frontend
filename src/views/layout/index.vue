<template>
        <div class="home">
            <div class="home_slider" :style="{width:slider_width+'px'}">
               <logo></logo>
               <el-scrollbar class="scroll">
                 <el-menu :collapse="just_fold?true:false" :default-active="router.path" background-color="#001529" text-color="white">
                    <homemenu :routes="routes"></homemenu>
                 </el-menu>
               </el-scrollbar>
            </div>
            <div class="home_topbar" :style="{ width: `calc(100% - ${slider_width}px)`, left:slider_width+'px'}">
                <topbar></topbar>
            </div>
            <div class="home_main" :style="{ width: `calc(100% - ${slider_width}px)`, left:slider_width+'px'}">
                <router-view v-if="is_refresh"></router-view>
                <template v-if="homevision">
                   <el-card style="margin: 20px;">
                     <img src="../../assets/images/41fba72f9c8c496fa6566355a1297060.gif" style="width: 100px;height: 100px;border-radius: 50%;">
                     <span class="font">{{ timemessage }}</span>
                     <span class="font">{{ managerInfo.username }}</span>
                   </el-card>
                </template>
                
            </div>
        </div>
</template>
    
<script setup lang='ts'>
    import logo from '../../components/logo.vue';
    import homemenu from '../../components/homemenu.vue';
    import userstore from '../../store/userstore';
    import { useRoute } from 'vue-router';
    import topbar from './topbar.vue';
    import topfold from '../../store/topfold';
    import { storeToRefs } from 'pinia';
    import refresh from '../../store/route_refresh';
    import { get_usermessage} from '../../utils/set_usermessage.ts';
    import time from '../../utils/time.ts';
 // import { onMounted } from 'vue';
    const routes=userstore().route
    const router=useRoute()
    const {just_fold,slider_width}=storeToRefs(topfold())
    const {is_refresh,homevision}=storeToRefs(refresh())
    const managerInfo=get_usermessage()
    const timemessage=time()
    // onMounted(()=>{
    //     console.log(managerInfo.headimg)
    //     console.log("999")
    // })
    
</script>
    
<style scoped>
    .home{
        width: 100%;
        height: 100vh;
        position: relative;
    }
    .home_slider{
        height: 100vh;
        background-color: #001529;
        transition: all,0.3s;
        overflow: hidden;
    }
    .home_topbar{
        position: fixed;
        top: 0px;
        height: 70px;
        /* background-color: whitesmoke; */
        transition: all,0.3s;
    }
    .home_main{
        position: absolute;
        top: 70px;
        height: calc(100% - 70px);
        overflow: auto;
        transition: all,0.3s;
        background:url(../../assets/icons/welcome.svg)
    }
    .scroll{
        width: 100%;
        height: calc(100vh - 120px);
    }
    .font{
      /* 文字清晰度核心：抗锯齿 */
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        font-size: 16px;
        color: #333; /* 不是纯黑，柔和不刺眼 */
        letter-spacing: 0.5px; /* 字间距，让文字不挤 */
        font-weight: 500; /* 中等粗细，不粗不细刚好 */
    }
</style>