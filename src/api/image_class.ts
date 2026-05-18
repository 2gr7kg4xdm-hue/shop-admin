// 这里写图库侧边栏模块接口
import request from "@/utils/request"

// 获取图库模块侧边栏分类数据接口
export function getImageAsideClassList(page: number) {
  return request({
    url: `admin/image_class/${page}`
  })
}
// 增加图库分类接口
export function createImageClass(data: any) {
  return request({
    url: `admin/image_class`,
    method: 'POST',
    data
  })
}
// 修改图库分类接口
export function updateImageClass(id: number, data: any) {
  return request({
    url: `admin/image_class/${id}`,
    method: 'POST',
    data
  })
}
// 删除图库分类接口
export function deleteImageClass(id: number) {
  return request({
    url: `admin/image_class/${id}/delete`,
    method: 'POST',
  })
}