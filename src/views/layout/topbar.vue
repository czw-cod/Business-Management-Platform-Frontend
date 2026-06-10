<template>
  <div class="topbar">
    <div class="leftbar">
      <div class="left_first">
        <el-icon @click="is_fold">
          <component :is="just_fold ? 'Expand' : 'Fold'"></component>
        </el-icon>
      </div>
      <el-breadcrumb separator-icon="ArrowRight">
        <el-breadcrumb-item v-for="(item, index) in useRoute().matched" :key="index" :to="item.path">
          <el-icon>
            <component :is="item.meta.icon"></component>
          </el-icon>
          <span class="first_sen">{{ item.meta.title }}</span>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="rightbar">
      <el-button :icon="Refresh" circle @click="refresh_function" />
      <el-button :icon="FullScreen" circle @click="fullscreen_function" />
      <el-popover
        title="主题设置"
        placement="bottom"
        :width="300"
      >
        <el-form>
          <el-form-item label="主题颜色" >
            <el-color-picker v-model="color" @click="themeColorChange" show-alpha :predefine="predefineColors" style="margin-left: 150px;"/>
          </el-form-item>
          <el-form-item label="暗黑模式">
            <el-switch
             v-model="modeValue"
              class="mt-2"
              style="margin-left: 5px"
              inline-prompt
              :active-icon="Moon"
              :inactive-icon="Sunny"
              @change="modeSwitch"
             />
          </el-form-item>
        </el-form>
        <template #reference> <el-button :icon="Setting" circle></el-button></template>
      </el-popover>
      <img :src="userInfo.headimg" style="width: 34px; height: 34px ; border-radius: 50%;" />
      <el-dropdown class="dropdown">
        <span class="el-dropdown-link">
          {{ userInfo.username }}
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="exit_function">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FullScreen, Moon, Refresh, Setting, Sunny } from "@element-plus/icons-vue";
import topfold from "../../store/topfold";
import { storeToRefs } from "pinia";
import {ref,reactive} from "vue"
import { useRoute, useRouter } from "vue-router";
import refresh from "../../store/route_refresh";
import { removetoken } from "../../utils/toktime";
import { get_usermessage,remove_usermessage } from "../../utils/set_usermessage";
const { just_fold, slider_width } = storeToRefs(topfold());
const { is_refresh,homevision } = storeToRefs(refresh());
const is_fold = () => {
  if (just_fold.value) {
    slider_width.value = 260;
    just_fold.value = false;
  } else {
    slider_width.value = 50;
    just_fold.value = true;
  }
};
const refresh_function = () => {
  is_refresh.value = false;
  homevision.value= false
  // nextTick(()=>{
  //   is_refresh.value=true
  // })
    const timer = setInterval(() => {
      is_refresh.value = true;
      homevision.value= true
      clearInterval(timer)
    }, 100);
};
const fullscreen_function=()=>{
  const full=document.fullscreenElement
  if(!full)  document.documentElement.requestFullscreen()
  else  document.exitFullscreen()
}
//获取用户信息
const userInfo=reactive(get_usermessage())
//退出登录（返回login）
const router=useRouter()
const exit_function=()=>{
      removetoken()
      remove_usermessage()
      router.replace({
        path:'/login'
      })
}

//主题颜色切换
const color = ref('rgba(255, 69, 0, 0.68)')
const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
])
const themeColorChange=()=>{
   const html=document.documentElement
   getComputedStyle(html).getPropertyValue(`--el-color-primary`)
   html.style.setProperty('--el-color-primary', color.value)
}

//暗黑与经典颜色切换
const modeValue=ref<boolean>(false)
const modeSwitch=()=>{
   const html=document.documentElement
   modeValue.value?html.className="dark":html.className=''
}
</script>

<style scoped>
.topbar {
  width: 100%;
  height: 100%;
  color: black;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.leftbar {
  display: flex;
  margin-left: 20px;
  align-items: center;
}
.left_first {
  margin-right: 20px;
}
.left_second {
  display: flex;
}
.first_sen {
  margin-right: 10px;
  /* 文字清晰度核心：抗锯齿 */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  /* 基础样式 */
  font-size: 14px;
  color: #333; /* 不是纯黑，柔和不刺眼 */
  letter-spacing: 0.5px; /* 字间距，让文字不挤 */
  font-weight: 500; /* 中等粗细，不粗不细刚好 */
}
.second_sen {
  margin-right: 10px;
}
.rightbar {
  display: flex;
  align-items: center;
  margin-right: 5px;
}
img {
  margin-left: 20px;
}
.dropdown {
  margin-left: 5px;
}
</style>
