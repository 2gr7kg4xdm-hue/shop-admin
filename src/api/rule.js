// 这里写公共模块相关接口
import request from "@/utils/request"

// 公告列表数据接口
export function getRuleList(page) {
  return request.get(`admin/rule/${page}`)
}

// 增加公告数据接口
export function createRule(data) {
  return request.post(`admin/rule`, data)
}// 修改公告数据接口
export function updateRule(id, data) {
  return request.post(`admin/rule/${id}`, data)
}