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
    import { ref, reactive } from 'vue';
    import type { FormInstance } from 'element-plus'
    import userstore from '../../store/userstore';
    import { useRouter } from "vue-router";
    import { gettoken } from '../../utils/toktime';
    const login_Form = reactive({ username: '', password: '' })
    const validatorusername = (_rules: any, value: string, callback: any) => {
        if (value.length >= 3 && value.length <= 10) callback()
        else callback(new Error('用户名长度须大于等于3且小于等于10'))
    }
    const validatorpassword = (_rules: any, value: string, callback: any) => {
        if (value.length >= 3 && value.length <= 10) callback()
        else callback(new Error('密码长度须大于等于3且小于等于10'))
    }
    const rules = {
        username: [
            { required: true, message: '用户名不能为空', trigger: 'blur' },
            { validator: validatorusername, trigger: 'blur' }
        ],
        password: [
            { required: true, message: '密码不能为空', trigger: 'blur' },
            { validator: validatorpassword, trigger: 'blur' }
        ]
    }
    const loginForm = ref<FormInstance>()
    const router = useRouter()
    const login = async () => {
        try {
            await loginForm.value!.validate()
            await userstore().userLogin(login_Form)
            const token = gettoken()
            if (token) {
                router.replace({ path: '/layout' })
            }
        } catch (error) {
            console.log('表单验证失败')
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
