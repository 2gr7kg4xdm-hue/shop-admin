// 这里写消息提示的方法
import { ElMessage } from 'element-plus'

export function toast(message, type = 'success', dangerouslyUseHTMLString = false) {
  ElMessage({
    message,
    type,
    dangerouslyUseHTMLString
  })
}
