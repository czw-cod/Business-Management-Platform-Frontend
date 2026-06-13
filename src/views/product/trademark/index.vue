<template>
  <el-card style="margin: 20px; width: calc(100% - 45px)">
    <el-button type="primary" size="default" icon="Plus" @click="dialogFormVisible_add=true">添加品牌</el-button>
    <el-table :data="tabledata" style="margin: 10px 0px" border>
      <el-table-column label="序号" width="80px" align="center">
        <template #="{$index }">
          {{ $index+1 }}
        </template>
      </el-table-column>
      <el-table-column label="品牌名称">
        <template #="{ row}">
          {{ row.tm_name }}
        </template>
      </el-table-column>
      <el-table-column label="品牌LOGO">
        <template #="{ row}">
          <img :src="row.logo_url" alt="" style="width: 120px" />
        </template>
      </el-table-column>
      <el-table-column label="品牌操作">
        <template #="{ row}">
          <el-button type="primary" :icon="Edit" @click="editmark(row)"></el-button>
          <el-button type="danger" :icon="Delete" @click="removemarkFuncation(row)"></el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-model:current-page="curpage"
      v-model:page-size="limit"
      :page-sizes="[3, 5, 7, 9]"
      :background="true"
      layout="prev, pager, next, jumper,->,total, sizes"
      :total="total"
      @change="gettrademark"
    >
    </el-pagination>
  </el-card>
  <el-dialog v-model="dialogFormVisible_add" title="添加品牌" width="500">
            <el-form :model="form" style="width: 80%;">
              <el-form-item label="品牌名称" label-width="80px">
                <el-input v-model="form.tm_name" autocomplete="off" />
              </el-form-item>
              <el-form-item label="品牌LOGO" label-width="80px">
                <el-upload
                    class="avatar-uploader"   
                    action="#"
                    :auto-upload="false" 
                    :show-file-list="true"   
                    :before-upload="beforeAvatarUpload"   
                >
                  <img v-if="form.logo_url" :src="form.logo_url" class="avatar" />
                  <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                </el-upload>
              </el-form-item>
            </el-form>
            <template #footer>
              <div class="dialog-footer">
                <el-button @click="dialogFormVisible_add = false">取消</el-button>
                <el-button type="primary" @click="addmark">确定</el-button>
              </div>
            </template>
    </el-dialog>

    <el-dialog v-model="dialogFormVisible_edit" title="编辑品牌" width="500">
      <el-form style="width: 80%;">
          <el-form-item label="品牌名称" label-width="80px">
             <el-input v-model="edit_form.tm_name" autocomplete="off" ></el-input>
          </el-form-item>
          <el-form-item label="品牌LOGO" label-width="80px">
            <el-upload
                    class="avatar-uploader"   
                    action="#"
                    :auto-upload="false" 
                    :show-file-list="true"   
                    :before-upload="beforeAvatarUpload"   
                >
                  <img v-if="edit_form.logo_url" :src="edit_form.logo_url" class="avatar" />
                  <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                </el-upload>
          </el-form-item>
      </el-form>
      <template #footer>
              <div class="dialog-footer">
                <el-button @click="dialogFormVisible_edit = false">取消</el-button>
                <el-button type="primary" @click="reqeditmarkFunction">确定</el-button>
              </div>
            </template>
    </el-dialog>

</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import reqTrademark from "../../../api/product/trademark";
import { Delete, Edit } from "@element-plus/icons-vue";
import reqaddmark from "../../../api/product/trademark/addmark";
import { ElMessage, ElMessageBox, type UploadProps } from "element-plus";
import reqeditmark from "../../../api/product/trademark/editmark";
import reqremovemark from "../../../api/product/trademark/remove";
const curpage = ref<number>(1);
const limit = ref<number>(3);
const total = ref<number>(0);
const tabledata = ref<any>([]);
const dialogFormVisible_add=ref<boolean>(false)
const dialogFormVisible_edit=ref<boolean>(false)
const form=reactive({
   tm_name:'',
   logo_url:''
})
const edit_form=reactive({
  id:'',
  tm_name:'',
  logo_url:''
})
//当分页器的选项变化时重新发请求拿数据
const gettrademark = async () => {
  try {
    const result: any = await reqTrademark(curpage.value, limit.value);
    if (result.code == 200) {
      total.value = Number(result.data.total);
      tabledata.value = result.data.records;
    } 
    else return;
  } catch (error) {
    console.log(error);
  }
};
//约束上传图片的格式和大小
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile:any) => {
  if (rawFile.type !== 'image/jpg'&&rawFile.type !== 'image/jpeg'&&rawFile.type !== 'image/png'&&rawFile.type !== 'image/gif') {
    ElMessage.error('上传的图片格式错误（应为.jpg或.jpeg或.png或.gif类型）!')
    return false
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('上传的图片大小不能超过2MB!')
    return false
  }
  else return true
}

//上传图片成功后的钩子(目前没有配合通过解析本地图片生成http的后端接口，所以这里只能上传固定图片地址)
// const handleAvatarSuccess: UploadProps['onSuccess'] = (response,uploadFile) => {
//   // form.tmUrl = URL.createObjectURL(uploadFile.raw!)
//   form.logoUrl='https://picsum.photos/seed/picsum/200/300'
// }

//点击确认添加mark（向reqaddmark接口发送请求）
const addmark=async()=>{
  dialogFormVisible_add.value=false
  let imgid = Math.floor(Math.random() * 1000)
  form.logo_url = `https://picsum.photos/id/${imgid}/200/200`
  try {
    const result:any=await reqaddmark(form)
  if(result.code==200) ElMessage.success('添加成功！')
  else ElMessage.error('添加失败！')
  } catch (error) {
    console.log(error)
  }
  form.tm_name=''
  form.logo_url=''
}
//点击打开编辑对话框
const editmark=(row:any)=>{
   edit_form.id=row.id
   edit_form.tm_name=row.tm_name
   edit_form.logo_url=row.logo_url
   dialogFormVisible_edit.value=true
}
//点击确认编辑mark（向reqeditmark发送请求）
const reqeditmarkFunction=async()=>{
   dialogFormVisible_edit.value=false
   let imgid = Math.floor(Math.random() * 1000)
   edit_form.logo_url = `https://picsum.photos/id/${imgid}/200/200`
   try {
    const result:any=await reqeditmark({id:edit_form.id,tm_name:edit_form.tm_name,logo_url:edit_form.logo_url})
   if(result.code==200){
    ElMessage.success('编辑成功！')
    gettrademark()
   }
   else{
    ElMessage.error(result.message)
    return 
   }
   } catch (error) {
    console.log(error)
   }
   edit_form.id=''
   edit_form.tm_name=''
   edit_form.logo_url=''  
}
//点击删除对应的mark（向reqremovemark发送请求）
const removemarkFuncation=(row:any)=>{
  ElMessageBox.confirm(
    '确认删除吗？',
    'Warning',
    {
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      type: 'warning',
    }
  )
    .then(async() => {
      try {
      const result:any=await reqremovemark(row.id)
    if(result.code==200){
      ElMessage.success('删除成功！')
      gettrademark()
    }
    else{
      ElMessage.error('删除失败！')
      console.log(result)
      return
    }
    } catch (error) {
      console.log(error)
    }
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '未执行删除!',
      })
    })
    
}
//挂载后发送请求拿数据
onMounted(() => {
  gettrademark();
});
</script>



<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>