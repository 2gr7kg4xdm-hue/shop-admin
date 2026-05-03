// 这里写图库模块接口
import request from "@/utils/request"

// 获取图库模块侧边栏分类数据
export function getImageAsideClassList(page) {
  return request({
    url: `admin/image_class/${page}`
  })
}