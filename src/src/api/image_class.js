// 这里写图库侧边栏模块接口
import request from "@/utils/request"

// 获取图库模块侧边栏分类数据接口
export function getImageAsideClassList(page) {
  return request({
    url: `admin/image_class/${page}`
  })
}
// 增加图库分类接口
export function createImageClass(data) {
  return request({
    url: `admin/image_class`,
    method: 'POST',
    data
  })
}
// 修改图库分类接口
export function updateImageClass(id, data) {
  return request({
    url: `admin/image_class/${id}`,
    method: 'POST',
    data
  })
}
// 删除图库分类接口
export function deleteImageClass(id) {
  return request({
    url: `admin/image_class/${id}/delete`,
    method: 'POST',
  })
}