// 这里写消息提示的方法
import { ElMessage, ElMessageBox } from 'element-plus'
// 消息提示
export function toast(message, type = 'success', dangerouslyUseHTMLString = false) {
  ElMessage({
    message,
    type,
    dangerouslyUseHTMLString
  })
}
// 退出登录消息弹框
export function showModel(content = '提示内容', title = '', type = 'warning') {
  return ElMessageBox.confirm(
    content,
    title,
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type,
    }
  )
}