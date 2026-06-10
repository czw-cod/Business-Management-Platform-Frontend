//管理员信息
export interface ManagerInfo{
  username:string,
  headimg:string
}
// 用户信息类型
export interface UserInfo {
  username: string;
  headimg: string;
  id?: number;
  name?: string;
  password?: string;
  phone?: string | null;
  createTime?: string;
  updateTime?: string;
}

// 用户列表响应类型
export interface UserListResponse {
  code: number;
  message: string;
  data: {
    records: UserInfo[];
    total: number;
    size: number;
    current: number;
    pages: number;
  };
}

// 用户表单类型（添加/编辑）
export interface UserForm {
  id?: number;
  username: string;
  name: string;
  password?: string;
  phone: string;
}

//分页参数
export interface Pagination{
  currentPage: number,
  pageSize: number
}

//分配员工
export interface employeeAssign{
  assignSelectedIds:any[],
  roleName:string
}
