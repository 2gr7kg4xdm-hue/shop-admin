// 这里写商品评价模块相关接口
import request from "@/utils/request"
import { queryToUrl } from "@/utils/queryToUrl"
// 商品评价列表数据接口
export const getCommentList = (page: number, query = {}) => {
  const r = queryToUrl(query)
  return request({
    url: `admin/goods_comment/${page}${r}`,
  })
}

// 修改商品评价状态接口
export function updateCommentStatus(id: number, status: number) {
  return request.post(`admin/goods_comment/${id}/update_status`, {
    status
  })
}
// 回复商品评价接口
export function reviewComment(id: number, data: any) {
  return request.post(`admin/goods_comment/review/${id}`, {
    data
  })
}
