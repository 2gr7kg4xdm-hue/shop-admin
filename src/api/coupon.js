// 这里写优惠券模块相关接口
import request from "@/utils/request"

// 优惠券列表数据接口
export function getCouponList(page) {
  return request.get(`admin/coupon/${page}`)
}
// 增加优惠券数据接口
export function createCoupon(data) {
  return request.post(`admin/coupon`, data)
}
// 修改优惠券数据接口
export function updateCoupon(id, data) {
  return request.post(`admin/coupon/${id}`, data)
}// 删除优惠券数据接口
export function deleteCoupon(id) {
  return request.post(`admin/coupon/${id}/delete`)
}
// 修改优惠券状态接口
export function updateCouponStatus(id, status) {
  return request.post(`admin/coupon/${id}/update_status`, {
    status: 0
  })
}