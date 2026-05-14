// 这里写商品分类的接口
import request from "@/utils/request"
// 商品分类列表接口
export function getCategoryList() {
  return request.get('admin/category')
}

// 增加商品数据接口
export function createCategory(data) {
  return request.post(`admin/category`, data)
}
// 修改商品数据接口
export function updateCategory(id, data) {
  return request.post(`admin/category/${id}`, data)
}
// 修改商品状态接口
export function updateCategoryStatus(id, status) {
  return request.post(`admin/category/${id}/update_status`, {
    status
  })
}
// 删除商品分类
export function deleteCategory(id) {
  return request.post(`admin/category/${id}/delete`)
}
// 分类关联产品列表接口
export function getCategoryGoods(id) {
  return request.get(`admin/app_category_item/list?category_id=${id}`)
}
// 删除关联产品接口
export function deleteCategoryGoods(id) {
  return request.post(`admin/app_category_item/${id}/delete`)
}
// 关联产品接口
export function categoryGoodsItem(data) {
  return request.post(`admin/app_category_item`, data)
}