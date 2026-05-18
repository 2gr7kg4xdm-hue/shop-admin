// 这里写关于后台首页统计的接口
import request from "@/utils/request"

// 后台首页统计接口1
export const getStatistics1 = () => {
  return request({
    url: 'admin/statistics1',
  })
}
// 后台首页统计接口2
export const getStatistics2 = () => {
  return request({
    url: 'admin/statistics2',
  })
}
// 后台首页统计接口3
export const getStatistics3 = (type: string) => {
  return request({
    url: `admin/statistics3?type=${type}`,
  })
}