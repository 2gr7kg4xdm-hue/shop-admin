// 这里写分销管理相关接口
import request from '@/utils/request'
import { queryToUrl } from "@/utils/queryToUrl"

// 分销数据统计接口
export function getAgentStatistics() {
  return request.get('admin/agent/statistics')
}
// 分销推广员列表接口
export const getAgentList = (page: number, query = {}) => {
  const r = queryToUrl(query)
  return request.get(`admin/agent/${page}${r}`,)
}
// 推广订单列表接口
export const getAgentOrderList = (page: number, query = {}) => {
  const r = queryToUrl(query)
  return request.get(`admin/user_bill/${page}${r}`,)
}
// 获取分销配置接口
export const getDistributionSetting = () => {
  return request.get(`admin/distribution_setting/get`)
}
// 修改分销配置接口
export const setDistributionSetting = (data: any) => {
  return request.post(`admin/distribution_setting/set`, data)
}