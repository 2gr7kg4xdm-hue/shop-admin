// 这里写图库主体模块接口
import request from "@/utils/request"

// 获取图库模块分类下的图片列表数据接口
export function getImageList(id: number, page = 1) {
  return request({
    url: `admin/image_class/${id}/image/${page}`
  })
}
// 获取修改图片名称数据接口
export function updateImage(id: number, name: string) {
  return request({
    url: `admin/image/${id}`,
    method: 'POST',
    data: {
      name
    }
  })
}
// 获取删除图片数据接口
export function delteImageList(ids: number[]) {
  return request({
    url: `admin/image/delete_all`,
    method: 'POST',
    data: {
      ids
    }
  })
}

// 上传图片网址
export const updateFileInternet = '/api/admin/image/upload'