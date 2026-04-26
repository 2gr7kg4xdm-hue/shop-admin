// 这里写管理员相关接口
import request from "@/utils/request"

// 登录接口
export const getLoginAPI = (data) => {
  return request({
    url: 'admin/login',
    method: 'POST',
    data
  })
}