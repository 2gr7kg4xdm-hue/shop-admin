// 这里写角色模块相关接口
import request from "@/utils/request"

// 角色列表数据接口
export function getRoleList(page: number) {
  return request.get(`admin/role/${page}`)
}

// 增加角色数据接口
export function createRole(data: any) {
  return request.post(`admin/role`, data)
}
// 修改角色数据接口
export function updateRole(id: number, data: any) {
  return request.post(`admin/role/${id}`, data)
}
// 删除角色数据接口
export function deleteRole(id: number) {
  return request.post(`admin/role/${id}/delete`)
}
// 修改角色状态接口
export function updateRoleStatus(id: number, status: number) {
  return request.post(`admin/role/${id}/update_status`, {
    status
  })
}
// 配置角色权限接口
export function setRoleRules(id: number, rule_ids: number[]) {
  return request.post(`admin/role/set_rules`, {
    id,
    rule_ids
  })
}