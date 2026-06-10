import real_request from "../../../utils/real_request";
import { type Pagination,type employeeAssign } from "../../../interface/userInfo";
enum API {
  //查询关键词下的角色
  ROLE_KEYWORD_URL='/admin/acl/role/keyword',
  // 查询角色列表
  ROLE_LIST_URL = '/admin/acl/role/list',
  // 查询当前角色下对应的员工
  ROLE_USERS_URL = '/admin/acl/role/users',
  // 查询除了此角色已有的所有员工（方便分配角色）
  ALL_EMPLOYEES_URL = '/admin/acl/role/all-employees',
  // 添加角色
  ROLE_SAVE_URL = '/admin/acl/role/save',
  // 分配角色
  ROLE_ASSIGN_URL = '/admin/acl/role/assign',
  // 删除角色
  ROLE_REMOVE_URL = '/admin/acl/role/remove',
  // 批量删除角色
  ROLE_BATCH_REMOVE_URL = '/admin/acl/role/batchRemove',
}
export const reqrolekeyword=(keyword:string)=>{
  return real_request.post(API.ROLE_KEYWORD_URL,{keyword})
}

export const reqrolelist=(data:Pagination)=>{
    return real_request.post(API.ROLE_LIST_URL,data)
}

export const reqroleusers=(roleName:string)=>{
    return real_request.post(API.ROLE_USERS_URL,{roleName})
}

export const reqallemployee=(roleName:string)=>{
  return real_request.post(API.ALL_EMPLOYEES_URL,{roleName})
}

export const reqaddrole=(roleName:string)=>{
  return real_request.post(API.ROLE_SAVE_URL,{roleName})
}

export const reqassign=(data:employeeAssign)=>{
  return real_request.post(API.ROLE_ASSIGN_URL,data)
}

export const reqremoverole=(id:number,roleName:string)=>{
  return real_request.post(API.ROLE_REMOVE_URL,{id,roleName})
}

export const reqbatchremoverole=(ids:number[],roleNames:string[])=>{
  return real_request.post(API.ROLE_BATCH_REMOVE_URL,{ids,roleNames})
}