// 这里写商品分类的接口
import request from "@/utils/request"

export function getCategoryList() {
  return request.get('admin/category')
}