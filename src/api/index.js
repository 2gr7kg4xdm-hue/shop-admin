// 这里写关于后台首页统计的接口
import request from "@/utils/request"

// 后台首页统计接口1
export const getStatistics1 = () => {
  return request({
    url: 'admin/statistics1',
  })
}