<template>
  <el-card style="width: calc(100% - 45px); margin: 20px">
    <el-form
      :inline="true"
      style="display: flex; justify-content: space-between"
    >
      <el-form-item label="用户名：">
        <el-input v-model="keyword" placeholder="请输入用户名" clearable></el-input>
      </el-form-item>
      <el-form-item style="margin-right: 40px">
        <el-button type="primary" @click="searchUser">搜索</el-button>
        <el-button type="default" @click="resetSearch">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
  <el-card style="width: calc(100% - 45px); margin: 20px">
    <el-button type="primary" icon="Plus" @click="openAddDialog">添加</el-button>
    <el-button
      type="danger"
      icon="Delete"
      :disabled="selectedIds.length === 0"
      @click="batchDelete"
    >
      批量删除
    </el-button>
    <el-table
      :data="userList"
      border
      style="margin-top: 30px"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" align="center" width="60px" />
      <el-table-column label="ID" prop="id" width="160px" align="center" />
      <el-table-column label="员工名称" prop="username" />
      <el-table-column label="员工姓名" prop="name" />
      <el-table-column label="手机号" prop="phone" width="150px" />
      <el-table-column label="创建时间" prop="create_time" width="180px" />
      <el-table-column label="操作" width="200px" align="center">
        <template #="{ row }">
          <el-button type="primary" size="small" icon="Edit" @click="openEditDialog(row)">
            编辑
          </el-button>
          <el-button type="danger" size="small" icon="Delete" @click="deleteUser(row)">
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
      @change="getUserList"
    />
  </el-card>

  <!-- 添加/编辑用户对话框 -->
  <el-dialog
    v-model="dialogVisible"
    :title="isEdit ? '编辑用户' : '添加用户'"
    width="500"
  >
    <el-form
      ref="formRef"
      :model="userForm"
      :rules="formRules"
      label-width="80px"
      style="width: 90%"
    >
      <el-form-item label="用户名" prop="username">
        <el-input v-model="userForm.username" placeholder="请输入用户名" />
      </el-form-item>
      <el-form-item label="姓名" prop="name">
        <el-input v-model="userForm.name" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="userForm.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item v-if="!isEdit" label="密码" prop="password">
        <el-input
          v-model="userForm.password"
          type="password"
          placeholder="请输入密码"
          show-password
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from "vue";
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from "element-plus";
import {
  reqUserList,
  reqAddUser,
  reqUpdateUser,
  reqDeleteUser,
  reqBatchDeleteUser,
} from "../../../api/acl/user";

// 分页参数
const pageForm = reactive({
  currentPage: 1,
  pageSize: 5,
});
const total = ref(0);
const userList = ref<any[]>([]);
const keyword = ref<string>("");
const selectedIds = ref<number[]>([]);

// 对话框状态
const dialogVisible = ref(false);
const isEdit = ref(false);
const formRef = ref<FormInstance>();

// 用户表单数据
const userForm = reactive({
  id: undefined as number | undefined,
  username: "",
  name: "",
  password: "",
  phone: "",
});

// 表单校验规则
const formRules: FormRules = {
  username: [
    { required: true, message: "请输入用户名", trigger: "blur" },
    { min: 3, max: 20, message: "用户名长度在 3 到 20 个字符", trigger: "blur" },
  ],
  name: [
    { required: true, message: "请输入姓名", trigger: "blur" },
  ],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    { min: 6, max: 20, message: "密码长度在 6 到 20 个字符", trigger: "blur" },
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号格式", trigger: "blur" },
  ],
};

// 获取用户列表
const getUserList = async () => {
  try {
    const result: any = await reqUserList(
      pageForm.currentPage,
      pageForm.pageSize,
      keyword.value
    );
    if (result.code === 200) {
      total.value = Number(result.data.total);
      userList.value = result.data.records;
    }
  } catch (error) {
    console.log(error);
  }
};

// 搜索用户
const searchUser = () => {
  pageForm.currentPage = 1;
  getUserList();
};

// 重置搜索
const resetSearch = () => {
  keyword.value = "";
  pageForm.currentPage = 1;
  getUserList();
};

// 表格多选变化
const handleSelectionChange = (selection: any[]) => {
  selectedIds.value = selection.map((item) => item.id);
};

// 打开添加对话框
const openAddDialog = () => {
  isEdit.value = false;
  dialogVisible.value = true;
  resetForm();
};

// 打开编辑对话框
const openEditDialog = (row: any) => {
  isEdit.value = true;
  dialogVisible.value = true;
  userForm.id = row.id;
  userForm.username = row.username;
  userForm.name = row.name;
  userForm.phone = row.phone || "";
  userForm.password = "";
};

// 重置表单
const resetForm = () => {
  userForm.id = undefined;
  userForm.username = "";
  userForm.name = "";
  userForm.password = "";
  userForm.phone = "";
};

// 提交表单（添加/编辑）
const submitForm = async () => {
  if (!formRef.value) return;
  await formRef.value.validate(async (valid) => {
    if (!valid) return;

    try {
      if (isEdit.value) {
        // 编辑用户
        const { id, username, name, phone } = userForm;
        const result: any = await reqUpdateUser({ id, username, name, phone });
        if (result.code === 200) {
          ElMessage.success("修改成功！");
          dialogVisible.value = false;
          getUserList();
        } else {
          ElMessage.error(result.message || "修改失败！");
        }
      } else {
        // 添加用户
        const result: any = await reqAddUser({
          username: userForm.username,
          name: userForm.name,
          password: userForm.password,
          phone: userForm.phone,
        });
        if (result.code === 200) {
          ElMessage.success("添加成功！");
          dialogVisible.value = false;
          // 添加成功后回到第一页查看新数据
          pageForm.currentPage = 1;
          getUserList();
        } else {
          ElMessage.error(result.message || "添加失败！");
        }
      }
    } catch (error) {
      console.log(error);
      ElMessage.error("操作失败！");
    }
  });
};

// 删除单个用户
const deleteUser = (row: any) => {
  ElMessageBox.confirm(`确认删除用户「${row.username}」吗？`, "警告", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(async () => {
      try {
        const result: any = await reqDeleteUser(row.id);
        if (result.code === 200) {
          ElMessage.success("删除成功！");
          // 如果当前页删完了，回到上一页
          if (userList.value.length === 1 && pageForm.currentPage > 1) {
            pageForm.currentPage--;
          }
          getUserList();
        } else {
          ElMessage.error(result.message || "删除失败！");
        }
      } catch (error) {
        console.log(error);
      }
    })
    .catch(() => {
      ElMessage.info("已取消删除");
    });
};

// 批量删除用户
const batchDelete = () => {
  if (selectedIds.value.length === 0) {
    ElMessage.warning("请选择要删除的用户");
    return;
  }

  ElMessageBox.confirm(
    `确认删除选中的 ${selectedIds.value.length} 个用户吗？`,
    "警告",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    }
  )
    .then(async () => {
      try {
        const result: any = await reqBatchDeleteUser(selectedIds.value);
        if (result.code === 200) {
          ElMessage.success("批量删除成功！");
          selectedIds.value = [];
          // 如果当前页删完了，回到上一页
          if (userList.value.length === 1 && pageForm.currentPage > 1) {
            pageForm.currentPage--;
          }
          getUserList();
        } else {
          ElMessage.error(result.message || "批量删除失败！");
        }
      } catch (error) {
        console.log(error);
      }
    })
    .catch(() => {
      ElMessage.info("已取消删除");
    });
};

// 挂载后获取用户列表
onMounted(() => {
  getUserList();
});
</script>

<style scoped>
</style>