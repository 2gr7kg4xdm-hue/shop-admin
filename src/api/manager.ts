// 这里写管理员相关接口
import request from "@/utils/request"
import { queryToUrl } from "@/utils/queryToUrl"
// 登录接口
export const getLoginAPI = (data: any) => {
  return request({
    url: 'admin/login',
    method: 'POST',
    data
  })
}

// 管理员信息和权限菜单接口
export const getManagerInfoAPI = () => {
  return request({
    url: 'admin/getinfo',
    method: 'POST'
  })
}
// 退出登录接口
export const getLogoutAPI = () => {
  return request({
    url: 'admin/logout',
    method: 'POST'
  })
}

// 修改密码接口
export const updatePasswordAPI = (data: any) => {
  return request({
    url: 'admin/updatepassword',
    method: 'POST',
    data
  })
}
// 获取管理员接口
export const getManagerList = (page: number, query: Record<string, any> = {}) => {
  const r = queryToUrl(query)
  return request({
    url: `admin/manager/${page}${r}`,
  })
}

// 修改管理员状态接口
export function updateManagerStatus(id: number, status: number) {
  return request.post(`admin/manager/${id}/update_status`, {
    status
  })
}
// 增加管理员状态接口
export function createManager(data: any) {
  return request.post(`admin/manager`, data)
}
// 修改管理员接口
export function updateManager(id: number, data: any) {
  return request.post(`admin/manager/${id}`, data)
}
// 删除管理员接口
export function deleteManager(id: number) {
  return request.post(`admin/manager/${id}/delete`)
}