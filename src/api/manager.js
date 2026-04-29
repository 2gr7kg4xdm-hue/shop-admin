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

// 管理员信息和权限菜单接口
export const getManagerInfoAPI = () => {
  return request({
    url: 'admin/getinfo',
    method: 'POST'
  })
}
// 退出登录接口
export const getLogoutAPI = () => {
  return request({
    url: 'admin/logout',
    method: 'POST'
  })
}

// 修改密码接口
export const updatePasswordAPI = (data) => {
  return request({
    url: 'admin/updatepassword',
    method: 'POST',
    data
  })
}