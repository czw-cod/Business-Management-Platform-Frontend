import { defineConfig,loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'

export default defineConfig(({mode})=>{
  //获取各种环境下对应的变量
  const env=loadEnv(mode,process.cwd())
  return{ 
  plugins: [
    vue(),
    // 必须配置这个插件！！！
    createSvgIconsPlugin({
      // 你的svg图标存放目录，路径必须正确
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      symbolId: 'icon-[dir]-[name]',
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve("./src")
    }
  },
  server:{
    proxy:{
      [env.VITE_APP_BASE_API]:{
        target:env.VITE_SERVE,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
 

}
})