// 这里写商品管理相关接口
import request from "@/utils/request"
import { queryToUrl } from "@/utils/queryToUrl"
// 商品列表数据接口
export function getGoodsList(page, query = {}) {
  const r = queryToUrl(query)
  return request.get(`admin/goods/${page}${r}`,)
}
// 增加商品数据接口
export function createGoods(data) {
  return request.post(`admin/goods`, data)
}
// 修改商品数据接口
export function updateGoods(id, data) {
  return request.post(`admin/goods/${id}`, data)
}// 批量删除商品数据接口
export function deleteGoods(ids) {
  return request.post(`admin/goods/delete_all`, {
    ids
  })
}
// 修改商品状态接口(批量上架/下架)
export function updateGoodsStatus(ids, status) {
  return request.post(`admin/goods/changestatus`, {
    ids,
    status
  })
}