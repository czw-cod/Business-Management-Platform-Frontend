import { defineStore } from "pinia";
import {ref} from "vue"
const refresh=defineStore('refresh',()=>{
   const is_refresh=ref(true)
   const homevision=ref(true)
   return {is_refresh,homevision}
})
export default refresh