// 这里写系统配置相关接口
import request from "@/utils/request"

// 获取原有系统设置接口
export function getSysconfing() {
  return request.get('admin/sysconfig')
}
// 修改系统设置接口
export function setSysconfing(data: any) {
  return request.post('admin/sysconfig', data)
}
// 上传文件
export const updateAction = '/api/admin/sysconfig/upload'
