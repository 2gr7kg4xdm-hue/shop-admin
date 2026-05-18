// 这里写优惠券模块相关接口
import request from "@/utils/request"

// 优惠券列表数据接口
export function getCouponList(page: number) {
  return request.get(`admin/coupon/${page}`)
}
// 增加优惠券数据接口
export function createCoupon(data: any) {
  return request.post(`admin/coupon`, data)
}
// 修改优惠券数据接口
export function updateCoupon(id: number, data: any) {
  return request.post(`admin/coupon/${id}`, data)
}
// 删除优惠券数据接口
export function deleteCoupon(id: number) {
  return request.post(`admin/coupon/${id}/delete`)
}
// 修改优惠券状态接口
export function updateCouponStatus(id: number) {
  return request.post(`admin/coupon/${id}/update_status`, {
    status: 0
  })
}