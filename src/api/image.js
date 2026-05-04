// 这里写图库主体模块接口
import request from "@/utils/request"

// 获取图库模块分类下的图片列表数据接口
export function getImageList(id, page = 1) {
  return request({
    url: `admin/image_class/${id}/image/${page}`
  })
}