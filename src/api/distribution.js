// 这里写分销管理相关接口
import request from '@/utils/request'

// 分销数据统计接口
export function getAgentStatistics() {
  return request.get('admin/agent/statistics')
}