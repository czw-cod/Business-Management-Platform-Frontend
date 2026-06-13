<template>
  <el-card style="width: calc(100% - 45px); margin: 20px">
    <el-form
      :inline="true"
      style="display: flex; justify-content: space-between"
    >
      <el-form-item label="角色名称：">
        <el-input v-model="keyword" placeholder="请输入角色名称" clearable></el-input>
      </el-form-item>
      <el-form-item style="margin-right: 40px">
        <el-button type="primary" @click="searchRole">搜索</el-button>
        <el-button type="default" @click="resetSearch">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
  <el-card style="width: calc(100% - 45px); margin: 20px">
    <el-button type="primary" icon="Plus" @click="addRoledialogview=true">添加</el-button>
    <el-button type="danger" icon="Delete" @click="batchRemoveRole" :disabled="roleIds.length === 0">批量删除</el-button>
    <el-table
      :data="roleList"
      border
      style="margin-top: 30px"
      @selection-change="roleSelectionChange"
    >
      <el-table-column type="selection" align="center" width="60px" />
      <el-table-column label="ID" prop="id" width="160px" align="center" />
      <el-table-column label="角色名称" prop="rolename" />
      <el-table-column label="此角色员工数量" prop="employeenum" width="160px" align="center" />
      <el-table-column label="操作" width="320px" align="center">
        <template #="{ row }">
          <el-button type="primary" size="small" icon="Search" @click="viewUsers(row)">
            查看员工
          </el-button>
          <el-button type="success" size="small" icon="User" @click="assignUser(row)">
            分配员工
          </el-button>
          <el-button type="danger" size="small" icon="Delete" @click="deleteRole(row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      style="margin-top: 15px"
      v-model:current-page="pageForm.currentPage"
      v-model:page-size="pageForm.pageSize"
      :page-sizes="[5, 10, 15, 20]"
      :background="true"
      layout="prev, pager, next, jumper,->,total, sizes"
      :total="total"
      @change="getRoleList"
    />
  </el-card>

  <!--添加角色对话框-->
  <el-dialog v-model="addRoledialogview" title="添加角色" width="30%">
     <el-form style="width: 60%;">
        <el-form-item label="角色名：">
          <el-input v-model="addrolevalue" placeholder="请输入添加的角色名"></el-input>
        </el-form-item>
     </el-form>
     <template #footer>
       <el-button @click="addRoledialogview=false">取消</el-button>
       <el-button @click="addRole" type="success">添加</el-button>
     </template>
  </el-dialog>
  <!-- 查看员工对话框 -->
  <el-dialog v-model="viewDialogVisible" :title="'【' + viewRoleName + '】下的员工'" width="700">
    <el-table :data="viewUserList" border max-height="400">
      <el-table-column label="ID" prop="id" width="80px" align="center" />
      <el-table-column label="姓名" prop="name" />
      <el-table-column label="手机号" prop="phone" width="150px" />
    </el-table>
    <template #footer>
      <el-button @click="viewDialogVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <!-- 分配员工对话框 -->
  <el-dialog v-model="assignDialogVisible" :title="'分配员工 - ' + assignRoleName" width="700">
    <el-table :data="assignUserList" border max-height="400" @selection-change="handleAssignSelection">
      <el-table-column type="selection" width="50px" />
      <el-table-column label="ID" prop="id" width="80px" align="center" />
      <el-table-column label="姓名" prop="name" />
      <el-table-column label="当前角色" prop="role" />
    </el-table>
    <template #footer>
      <el-button @click="assignDialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submitAssign">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { reqrolelist,reqrolekeyword,reqaddrole,reqroleusers,reqallemployee,reqassign,reqremoverole,reqbatchremoverole} from '../../../api/acl/role'
import { ElMessage, ElMessageBox } from 'element-plus'

// 分页参数
const pageForm = reactive({ currentPage: 1, pageSize: 5 })
const total = ref(0)
const roleList = ref<any[]>([])
const keyword = ref('')

//添加角色对话框
const addRoledialogview=ref<boolean>(false)
const addrolevalue=ref<string>('')

// 查看员工对话框
const viewDialogVisible = ref(false)
const viewRoleName = ref('')
const viewUserList = ref<any[]>([])

// 分配员工对话框
const assignDialogVisible = ref(false)
const assignRoleName = ref('')
const assignUserList = ref<any[]>([])
const assignSelectedIds = ref<number[]>([])

//删除角色
const removeid=ref(1)
const removeroleName=ref('')

//批量删除角色
const roleIds=ref<number[]>([])
const roleNames=ref<string[]>([])

// 搜索
const searchRole = async() => {
   try {
    const result:any=await reqrolekeyword(keyword.value)
    if(result.code==200){
      roleList.value=result.data.records
      total.value=1
    }
    else{
      ElMessage.error('角色获取失败！')
    }
   } catch (error) {
    console.log(error)
   }
}
// 重置
const resetSearch = () => {
  keyword.value='',
  getRoleList()
}

// 获取角色列表
const getRoleList = async() => {
  try {
    const result:any=await reqrolelist({currentPage:pageForm.currentPage,pageSize:pageForm.pageSize})
    if(result.code==200) {
      roleList.value=result.data.records
      total.value=Number(result.data.total)
    }
    else ElMessage.error('获取角色列表失败！') 
  } catch (error) {
    console.log(error)
  }
}

//添加角色
const addRole=async()=>{
   try {
    const result:any=await reqaddrole(addrolevalue.value)
    if(result.code==200){
      getRoleList()
      ElMessage.success('添加成功!')
      addrolevalue.value=''
    }
    else{
      ElMessage.error(result.message)
      addrolevalue.value=''
    }
   } catch (error) {
    console.log(error)
   }
}

// 查看员工
const viewUsers = async(row: any) => {
  viewRoleName.value = row.rolename
  viewDialogVisible.value = true
  try {
    const result:any=await reqroleusers(viewRoleName.value)
    if(result.code==200){
      viewUserList.value=result.data.records
    }
    else{
      ElMessage.error(result.message)
    }
  } catch (error) {
    console.log(error)
  }
}

// 分配员工
const assignUser = async(row: any) => {
  assignRoleName.value = row.rolename
  assignDialogVisible.value = true
  try {
    const result:any=await reqallemployee(row.rolename)
    if(result.code==200){
      assignUserList.value=result.data.records
      assignRoleName.value=row.rolename
    }
    else{
      ElMessage.error(result.message)
    }
  } catch (error) {
    console.log(error)
  }
}

const handleAssignSelection = (selection: any[]) => {
  assignSelectedIds.value = selection.map((s) => s.id)
}

const submitAssign = async() => {
  try {
    const result:any=await reqassign({assignSelectedIds:assignSelectedIds.value,roleName:assignRoleName.value})
    if(result.code==200){
      getRoleList()
      ElMessage.success("分配成功！")
      assignDialogVisible.value=false
    }
    else{
      ElMessage.error(result.message)
    }
  } catch (error) {
    console.log(error)
  }
}

// 删除角色
const deleteRole = async(row: any) => {
 
  ElMessageBox.confirm(`确认删除${row.roleName}吗？`,"警告",{
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async()=>{
    removeid.value=row.id
    removeroleName.value=row.roleName
    try {
    const result:any=await reqremoverole(removeid.value,removeroleName.value)
    if(result.code==200){
      getRoleList()
      ElMessage.success("角色删除、解绑成功！")
    }
    else{
      ElMessage.error(result.message)
    }
  } catch (error) {
    console.log(error)
  }
  }).catch(()=>{
    ElMessage.info("已取消删除！")
  })
} 

//批量删除角色
const roleSelectionChange=(selection:any[])=>{
    roleIds.value=selection.map((item)=>{ return item.id})
    roleNames.value=selection.map((item)=>{ return item.rolename})
}
const batchRemoveRole=()=>{
     ElMessageBox.confirm("确定删除已勾选的角色吗？","警告",{
      confirmButtonText:"确定",
      cancelButtonText:"取消",
      type:'warning',
     }).then(async()=>{
       try {
         const result:any=await reqbatchremoverole(roleIds.value,roleNames.value)
         if(result.code=200){
           getRoleList()
           ElMessage.success("角色批量删除成功！")
         }
         else{
          ElMessage.error(result.message)
         }
       } catch (error) {
        console.log(error)
      }  
     }).catch(()=>{
         ElMessage.info("已取消批量删除！")
     })
}
 


onMounted(() => { getRoleList() })
</script>

<style scoped>
</style>
