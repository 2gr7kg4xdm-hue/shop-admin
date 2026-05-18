// 这里写权限模块相关接口
import request from "@/utils/request"

// 权限列表数据接口
export function getRuleList(page: number) {
  return request.get(`admin/rule/${page}`)
}

// 增加权限数据接口
export function createRule(data: any) {
  return request.post(`admin/rule`, data)
}
// 修改权限数据接口
export function updateRule(id: number, data: any) {
  return request.post(`admin/rule/${id}`, data)
}
// 修改权限状态接口
export function updateRuleStatus(id: number, status: number) {
  return request.post(`admin/rule/${id}/update_status`, {
    status
  })
}
// 删除
export function deleteRule(id: number) {
  return request.post(`admin/rule/${id}/delete`)
}