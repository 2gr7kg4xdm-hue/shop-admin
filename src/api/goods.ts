// 这里写商品管理相关接口
import request from "@/utils/request"
import { queryToUrl } from "@/utils/queryToUrl"
// 商品列表数据接口
export function getGoodsList(page: number, query: Record<string, any> = {}) {
  const r = queryToUrl(query)
  return request.get(`admin/goods/${page}${r}`,)
}
// 增加商品数据接口
export function createGoods(data: any) {
  return request.post(`admin/goods`, data)
}
// 修改商品数据接口
export function updateGoods(id: number, data: any) {
  return request.post(`admin/goods/${id}`, data)
}
// 批量删除商品数据接口
export function deleteGoods(ids: number[]) {
  return request.post(`admin/goods/delete_all`, {
    ids
  })
}
// 批量恢复商品数据接口
export function restoreGoods(ids: number[]) {
  return request.post(`admin/goods/restore`, {
    ids
  })
}
// 彻底删除商品数据接口
export function destoryGoods(ids: number[]) {
  return request.post(`admin/goods/destroy`, {
    ids
  })
}
// 修改商品状态接口(批量上架/下架)
export function updateGoodsStatus(ids: number[], status: number) {
  return request.post(`admin/goods/changestatus`, {
    ids,
    status
  })
}
// 查看商品资料接口
export function readGoods(id: number) {
  return request.get(`admin/goods/read/${id}`)
}
// 设置商品轮播图接口
export function setGoodsBanners(id: number, data: any) {
  return request.post(`admin/goods/banners/${id}`, data)
}
// 更新商品规格接口
export function updateGoodsSkus(id: number, data: any) {
  return request.post(`admin/goods/updateskus/${id}`, data)
}
// 添加商品规格选项接口
export function createGoodsSkusCard(data: any) {
  return request.post(`admin/goods_skus_card`, data)
}
// 修改商品规格选项接口
export function updateGoodsSkusCard(id: number, data: any) {
  return request.post(`admin/goods_skus_card/${id}`, data)
}
// 删除商品规格选项接口
export function deleteGoodsSkusCard(id: number) {
  return request.post(`admin/goods_skus_card/${id}/delete`)
}
// 排序商品规格选项接口
export function sortGoodsSkusCard(data: any) {
  return request.post(`admin/goods_skus_card/sort`, data)
}
// 添加商品规格选项的值接口
export function createGoodsSkusCardValue(data: any) {
  return request.post(`admin/goods_skus_card_value`, data)
}
// 修改商品规格选项的值接口
export function updateGoodsSkusCardValue(id: number, data: any) {
  return request.post(`admin/goods_skus_card_value/${id}`, data)
}
// 删除商品规格选项的值接口
export function deleteGoodsSkusCardValue(id: number) {
  return request.post(`admin/goods_skus_card_value/${id}/delete`)
}
// 选择设置商品规格选项和值接口
export function selectAndSetGoodsSkuCard(id: number, data: any) {
  return request.post(`admin/goods_skus_card/${id}/set`, data)
}