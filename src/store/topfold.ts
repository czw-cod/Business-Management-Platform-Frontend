import { defineStore } from "pinia";
import { ref } from "vue";
const topfold=defineStore('topbar',()=>{
     const just_fold=ref(false)
     const slider_width=ref(260)
    return {just_fold,slider_width}
})
export default topfold