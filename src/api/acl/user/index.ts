// 用户管理 API 统一管理
import real_request from "../../../utils/real_request";

enum API {
  // 获取用户列表（分页）
  USER_LIST_URL = "/admin/acl/user/",
  // 添加用户
  USER_ADD_URL = "/admin/acl/user/save",
  // 修改用户
  USER_UPDATE_URL = "/admin/acl/user/update",
  // 删除单个用户
  USER_DELETE_URL = "/admin/acl/user/remove/",
  // 批量删除用户
  USER_BATCH_DELETE_URL = "/admin/acl/user/batchRemove",
}

// 获取用户列表（分页）
export const reqUserList = (page: number, limit: number, username: string = "") => {
  if (username.trim()) {
    return real_request.get(API.USER_LIST_URL + `${page}/${limit}?username=${username}`);
  }
  return real_request.get(API.USER_LIST_URL + `${page}/${limit}`);
};

// 添加用户
export const reqAddUser = (data: any) => {
  return real_request.post(API.USER_ADD_URL, data);
};

// 修改用户
export const reqUpdateUser = (data: any) => {
  return real_request.put(API.USER_UPDATE_URL, data);
};

// 删除单个用户
export const reqDeleteUser = (id: number) => {
  return real_request.delete(API.USER_DELETE_URL + id);
};

// 批量删除用户
export const reqBatchDeleteUser = (idList: number[]) => {
  return real_request.delete(API.USER_BATCH_DELETE_URL, { data: idList });
};
