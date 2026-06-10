<template>
  <el-card>
    <el-form :inline="true">
      <el-form-item label="一级分类" style="width: 240px">
        <el-select v-model="select1" @change="levelFrist">
          <el-option
            v-for="(item) in level_1Form"
            :key="item.id"
            :value="item.id"
            :label="item.name"
          >
            {{ item.name }}
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="二级分类" style="width: 240px">
        <el-select v-model="select2" @change="levelSecond">
          <el-option
            v-for="(item) in level_2Form"
            :key="item.id"
            :value="item.id"
            :label="item.name"
          >
            {{ item.name }}
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="三级分类" style="width: 240px">
        <el-select v-model="select3" @change="levelThird">
          <el-option
            v-for="(item) in level_3Form"
            :key="item.id"
            :value="item.id"
            :label="item.name"
          >
            {{ item.name }}
          </el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
  <el-card>
    <el-button :icon="Plus" type="primary" @click="dialogvision_add = true"
      >添加平台属性</el-button
    >
    <el-table style="margin-top: 10px" border :data="attrForm">
      <el-table-column label="序号" align="center" width="80px">
        <template #="{ $index }">
          {{ $index + 1 }}
        </template>
      </el-table-column>
      <el-table-column label="属性名称" width="120px">
        <template #="{ row }">
          {{ row.name }}
        </template>
      </el-table-column>
      <el-table-column label="属性值">
        <template #="{ row }">
          <el-button
            v-for="(item) in row.valueList"
            :key="row.id"
            type="primary"
            >{{ item }}</el-button
          >
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200px">
        <template #="{ $index }">
          <el-button :icon="Edit" type="primary" @click="editAttr($index)"></el-button>
          <el-button
            :icon="Delete"
            type="danger"
            @click="removeAttr($index)"
          ></el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
  <el-dialog v-model="dialogvision_add" title="添加属性" width="500">
    <el-form
      style="width: 80%"
      ref="addFormRef"
      :model="attr_addFrom"
      :rules="addRules"
    >
      <el-form-item label="属性名称" label-width="80px">
        <el-input v-model="attr_addFrom.attrName"></el-input>
      </el-form-item>
      <el-form-item label="属性值" label-width="80px">
        <el-input
          v-model="attrValue"
          placeholder="多个值用顿号隔开，如：66W、80W"
        ></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="cancel">取消</el-button>
      <el-button type="primary" @click="handleConfirm">确定</el-button>
    </template>
  </el-dialog>
  <el-dialog v-model="dialogvision_edit" title="编辑属性" width="500">
    <el-form
      style="width: 80%"
      :model="attr_editFrom"
    >
      <el-form-item label="属性名称" label-width="80px">
        <el-input v-model="attr_editFrom.attrName"></el-input>
      </el-form-item>
      <el-form-item label="属性值" label-width="80px">
        <el-input
          v-model="edit_attrValue"
          placeholder="多个值用顿号隔开，如：66W、80W"
        ></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="cancel_edit">取消</el-button>
      <el-button type="primary" @click="handleConfirm_edit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { Delete, Edit, Plus } from "@element-plus/icons-vue";
import reqlevel_1 from "../../../api/product/attr/level_1";
import reqlevel_2 from "../../../api/product/attr/level_2";
import reqlevel_3 from "../../../api/product/attr/level_3";
import { onMounted, ref, reactive } from "vue";
import { ElMessage } from "element-plus";
import type { FormInstance } from "element-plus";
import reqaddattr from "../../../api/product/attr/addattr";
import { type addmarkattr } from "../../../interface/markattr";
import { ElMessageBox } from "element-plus";
import { type removeattr } from "../../../interface/markattr";
import reqremoveattr from "../../../api/product/attr/removeattr";
import { type editattr } from "../../../interface/markattr";
import reqeditattr from "../../../api/product/attr/editattr";
const level_1Form = ref<any>([]);
const level_2Form = ref<any>([]);
const level_3Form = ref<any>([]);
const attrForm = ref<any>([]);
const select1 = ref("");
const select2 = ref("");
const select3 = ref("");
const dialogvision_add = ref<boolean>(false);
const dialogvision_edit = ref<boolean>(false);
const attrValue = ref<string>("");
const edit_attrValue=ref<string>("")
const addFormRef = ref<FormInstance>();
const attr_addFrom = reactive<addmarkattr>({
  categoryId: 0,
  attrName: "",
  attrValueList: [""],
});
const attr_editFrom=reactive<editattr>({
  categoryId:0,
  index:0,
  attrName:'',
  attrValueList: [""],
})
const attr_removeForm = reactive<removeattr>({
  categoryId: 0,
  index: 0,
});
const addRules = {
  // 属性值校验（顿号分隔）
  attrValue: [
    { required: true, message: "请输入属性值", trigger: "blur" },
    {
      validator: (value: string, callback: any) => {
        if (!value.trim()) return callback(new Error("请输入属性值"));

        // 校验格式：仅允许中文、英文、数字、中文顿号
        const validReg = /^[\u4e00-\u9fa5a-zA-Z0-9、]+$/;
        if (!validReg.test(value)) {
          return callback(
            new Error("只能输入中文、英文、数字，多个值用顿号「、」分隔")
          );
        }

        // 校验不能只有顿号
        if (value.replace(/、/g, "").trim() === "") {
          return callback(new Error("请输入有效的属性值，不能只有顿号"));
        }

        callback();
      },
      trigger: "blur",
    },
  ],
};
onMounted(async () => {
  try {
    const result: any = await reqlevel_1();
    if (result.code == 200) {
      level_1Form.value = result.data;
    } else {
      ElMessage.error("信息获取失败！");
    }
  } catch (error) {
    console.log(error);
  }
});
const levelFrist = async (id: number) => {
  try {
    const result: any = await reqlevel_2(id);
    if (result.code == 200) {
      level_2Form.value = result.data;
      console.log(result.data);
    } else {
      ElMessage.error("信息获取失败！");
    }
  } catch (error) {
    console.log(error);
  }
};
const levelSecond = async (id: number) => {
  try {
    const result: any = await reqlevel_2(id);
    if (result.code == 200) {
      level_3Form.value = result.data;
    } else {
      ElMessage.error("信息获取失败！");
    }
  } catch (error) {
    console.log(error);
  }
};
const levelThird = async (id: number) => {
  try {
    const result: any = await reqlevel_3(id);
    if (result.code == 200) {
      attrForm.value = result.data;
      attr_addFrom.categoryId = id;
      attr_editFrom.categoryId = id
    } else {
      ElMessage.error("信息获取失败！");
    }
  } catch (error) {
    console.log(error);
  }
};
const cancel = () => {
  dialogvision_add.value = false;
  attr_addFrom.attrName = "";
  attrValue.value = "";
};
const handleConfirm = async () => {
  await addFormRef.value!.validate(async (valid) => {
    if (valid) {
      // 校验通过，顿号转数组提交
      const attrValueList = attrValue.value
        .split("、")
        .map((item) => item.trim())
        .filter((item) => item);
      attr_addFrom.attrValueList = attrValueList;
      // 调用接口
      try {
        const result: any = await reqaddattr(attr_addFrom);
        if (result.code == 200) {
          ElMessage.success("属性添加成功！");
          dialogvision_add.value = false;
        } else ElMessage.error("属性添加失败！");

        try {
          const result_display: any = await reqlevel_3(attr_addFrom.categoryId);
          if ((result.code = 200)) attrForm.value = result_display.data;
          else console.log("属性列表获取失败！");
        } catch (error) {
          console.log(error);
        }
      } catch (error) {
        console.log(error);
      }
    }
  });
};
const removeAttr = (index: any) => {
  ElMessageBox.confirm("确认要删除这条属性?", "Warning", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(async () => {
      attr_removeForm.categoryId = attr_addFrom.categoryId;
      attr_removeForm.index = index;
      try {
        const result: any = await reqremoveattr(attr_removeForm);
        if (result.code == 200) {
          ElMessage.success("删除属性成功！");
        } else {
          ElMessage.error("删除属性失败！");
        }
        try {
          const result_display: any = await reqlevel_3(attr_addFrom.categoryId);
          if ((result.code = 200)) attrForm.value = result_display.data;
          else console.log("属性列表获取失败！");
        } catch (error) {
          console.log(error);
        }
      } catch (error) {
        console.log(error);
      }
    })
    .catch(() => {
      ElMessage.info("未执行删除操作！");
    });
};
const cancel_edit=()=>{
  attr_editFrom.attrName=''
  attr_editFrom.attrValueList=[]
  dialogvision_edit.value=false
}
const editAttr=(index:any)=>{
  dialogvision_edit.value=true
  attr_editFrom.index=index
}
const handleConfirm_edit=async()=>{
    const attrValueList = edit_attrValue.value
        .split("、")
        .map((item) => item.trim())
        .filter((item) => item);
      attr_editFrom.attrValueList = attrValueList;
//发送edit请求
     try {
       const result:any=await reqeditattr(attr_editFrom)
       if(result.code==200){
        ElMessage.success('编辑成功！')
        try {
          const result_display: any = await reqlevel_3(attr_addFrom.categoryId);
          if ((result.code = 200)) attrForm.value = result_display.data;
          else console.log("属性列表获取失败！");
        } catch (error) {
          console.log(error)
        }
       }
       else  ElMessage.error('编辑失败！')
     } catch (error) {
        console.log(error)
     }
}
</script>

<style></style>
