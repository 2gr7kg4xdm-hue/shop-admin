// 这里写会员模块相关接口
import request from "@/utils/request"

// 会员列表数据接口
export function getLevelList(page) {
  return request.get(`admin/user_level/${page}`)
}

// 增加会员数据接口
export function createLevel(data) {
  return request.post(`admin/user_level`, data)
}
// 修改会员数据接口
export function updateLevel(id, data) {
  return request.post(`admin/user_level/${id}`, data)
}// 删除会员数据接口
export function deleteLevel(id) {
  return request.post(`admin/user_level/${id}/delete`)
}
// 修改会员状态接口
export function updateLevelStatus(id, status) {
  return request.post(`admin/user_level/${id}/update_status`, {
    status
  })
}
