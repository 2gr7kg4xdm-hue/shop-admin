// 这里写订单列表相关接口
import request from "@/utils/request"
import { queryToUrl } from "@/utils/queryToUrl"
// 订单列表数据接口
export function getOrderList(page, query = {}) {
  const r = queryToUrl(query)
  return request.get(`admin/order/${page}${r}`,)
}
// 批量删除订单数据接口
export function deleteOrder(ids) {
  return request.post(`admin/order/delete_all`, {
    ids
  })
}
// 订单列表数据接口
export function exportExcel(query = {}) {
  const r = queryToUrl(query)
  return request.post(`admin/order/excelexport${r}`, {}, {
    responseType: 'blob'
  })
}
// 查看订单物流信息接口
export function getShipInfo(id) {
  return request.get(`admin/order/${id}/get_ship_info`,)
}
// 拒绝or同意退款接口
export function refundOrder(id, data) {
  return request.post(`admin/order/${id}/handle_refund`, data)
}
