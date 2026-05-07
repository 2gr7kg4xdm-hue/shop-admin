// 这里写角色模块相关接口
import request from "@/utils/request"

// 角色列表数据接口
export function getRoleList(page) {
  return request.get(`admin/role/${page}`)
}

// 增加角色数据接口
export function createRole(data) {
  return request.post(`admin/role`, data)
}
// 修改角色数据接口
export function updateRole(id, data) {
  return request.post(`admin/role/${id}`, data)
}// 删除角色数据接口
export function deleteRole(id) {
  return request.post(`admin/role/${id}/delete`)
}
// 修改角色状态接口
export function updateRoleStatus(id, status) {
  return request.post(`admin/role/${id}/update_status`, {
    status
  })
}
// 配置角色权限接口
export function setRoleRules(id, rule_ids) {
  return request.post(`admin/role/set_rules`, {
    id,
    rule_ids
  })
}