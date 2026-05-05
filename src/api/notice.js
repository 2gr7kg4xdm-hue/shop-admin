// 这里写公共模块相关接口
import request from "@/utils/request"

// 公告列表数据接口
export function getNoticeList(page) {
  return request({
    url: `admin/notice/${page}`
  })
}

// 增加公告数据接口
export function createNotice(data) {
  return request({
    url: `admin/notice`,
    method: 'POST',
    data
  })
}
