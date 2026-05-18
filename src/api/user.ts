// 这里写用户模块相关接口
import request from "@/utils/request"
import { queryToUrl } from "@/utils/queryToUrl"
// 用户列表数据接口
export const getUserList = (page: number, query: Record<string, any> = {}) => {
  const r = queryToUrl(query)
  return request({
    url: `admin/user/${page}${r}`,
  })
}


// 增加用户数据接口
export function createUser(data: any) {
  return request.post(`admin/user`, data)
}
// 修改用户数据接口
export function updateUser(id: number, data: any) {
  return request.post(`admin/user/${id}`, data)
}
// 删除用户数据接口
export function deleteUser(id: number) {
  return request.post(`admin/user/${id}/delete`)
}
// 修改用户状态接口
export function updateUserStatus(id: number, status: number) {
  return request.post(`admin/user/${id}/update_status`, {
    status
  })
}
