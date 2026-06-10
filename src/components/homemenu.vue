<template>
               <template v-for="(item) in routes" :key="item.path">
                   <el-menu-item v-if="!item.children&&!item.meta.hidden" :index="item.path" :icon="item.meta.icon" @click="goRoute">
                    <template #title>
                      <el-icon><component :is="item.meta.icon"></component></el-icon>
                      <span>{{ item.meta.title }}</span>
                    </template>
                  </el-menu-item>
                   <el-sub-menu v-if="item.children&&!item.meta.hidden" :icon="item.meta.icon" :index="item.path">
                      <template #title>
                        <el-icon><component :is="item.meta.icon"></component></el-icon>
                        <span>{{ item.meta.title }}</span>
                      </template>
                      <homemenu :routes="item.children"></homemenu>
                   </el-sub-menu>
               </template>
</template>
    
<script setup lang='ts'>
import { useRouter } from 'vue-router';
    defineProps<{routes:any}>()
    // defineOptions({ name: 'homemenu' })
    const router=useRouter()
    const goRoute=(vc:any)=>{
        router.push(vc.index)
    }
</script>
    
<style>
     
</style>