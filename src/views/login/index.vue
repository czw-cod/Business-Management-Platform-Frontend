<template>
        <div class="login_container">
            <el-row>
                <el-col :span="12" :xs="0"></el-col>
                 <el-col :span="12" :xs="24">
                    <el-form class="login_form" :model="login_Form" :rules="rules" ref="loginForm">
                        <h1>Hello</h1>
                        <h2>欢迎来到硅谷甄选</h2>
                        <el-form-item prop="username">
                            <el-input :prefix-icon="User" v-model="login_Form.username"></el-input>
                        </el-form-item>
                        <el-form-item prop="password">
                            <el-input :prefix-icon="Lock" type="password" v-model="login_Form.password" show-password></el-input>
                        </el-form-item>
                        <el-form-item>
                            <el-button class="login_btn" type="primary" @click="login">登录</el-button>
                        </el-form-item>
                    </el-form>
                 </el-col>
            </el-row>
        </div>
</template>
    
<script setup lang='ts'>
    import { User,Lock} from '@element-plus/icons-vue';
    import {ref,reactive} from 'vue';
    import userstore from '../../store/userstore';
    import { useRouter } from "vue-router";
    import { gettoken } from '../../utils/toktime';
    const login_Form=reactive({username:'',password:''})
    const validatorusername=(value:any,callback:any)=>{
        if(value.length>=3&&value.length<=10)  callback()
        else callback('用户名长度须大于等于3且小于等于10')
    }
    const validatorpassword=(value:any,callback:any)=>{
        if(value.length>=3&&value.length<=10)  callback()
        else callback('用户名长度须大于等于3且小于等于10')
    }
    const rules=reactive({
          username:[{trigger:'blur',validator:validatorusername}],
          password:[{trigger:'blur',validator:validatorpassword}]
    })
    const loginForm=ref()
    const router=useRouter()
    const login=async()=>{
        await loginForm.value.validate()
        await userstore().userLogin(login_Form)
        const token=gettoken()
        if(token){
            router.replace({
                path:'/layout'
            })
        }
    }
</script>
    
<style scoped>
    .login_container{
        width: 100%;
        height: 100vh;
        background: url(../../assets/images/background.jpg);
    }
    .login_form{
        position: relative;
        width: 80%;
        top:30vh;
        background: url(../../assets/images/login_form.png);
        padding: 40px;
    }
    h1{
        color: white;
        font-size: 40px;
    }
    h2{
        color:white;
        font-size: 20px;
    }
    .el-form-item{
        position: relative;
        width: 80%;
    }
    .login_btn{
        width: 100%;

    }
</style>