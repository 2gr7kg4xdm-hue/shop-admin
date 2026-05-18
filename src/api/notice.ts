// 这里写公共模块相关接口
import request from "@/utils/request"

// 公告列表数据接口
export function getNoticeList(page: number) {
  return request({
    url: `admin/notice/${page}`
  })
}

// 增加公告数据接口
export function createNotice(data: any) {
  return request({
    url: `admin/notice`,
    method: 'POST',
    data
  })
}
// 修改公告数据接口
export function updateNotice(id: number, data: any) {
  return request({
    url: `admin/notice/${id}`,
    method: 'POST',
    data
  })
}
// 删除公告数据接口
export function deleteNotice(id: number) {
  return request({
    url: `admin/notice/${id}/delete`,
    method: 'POST'
  })
}
