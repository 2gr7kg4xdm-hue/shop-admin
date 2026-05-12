// 这里写规格模块相关接口
import request from "@/utils/request"

// 规格列表数据接口
export function getSkusList(page) {
  return request.get(`admin/skus/${page}`)
}
// 增加规格数据接口
export function createSkus(data) {
  return request.post(`admin/skus`, data)
}
// 修改规格数据接口
export function updateSkus(id, data) {
  return request.post(`admin/skus/${id}`, data)
}// 批量删除规格数据接口
export function deleteSkus(ids) {
  ids = Array.isArray(ids) ? ids : [ids]
  return request.post(`admin/skus/delete_all`, {
    ids
  })
}
// 修改规格状态接口
export function updateSkusStatus(id, status) {
  return request.post(`admin/skus/${id}/update_status`, {
    status
  })
}
