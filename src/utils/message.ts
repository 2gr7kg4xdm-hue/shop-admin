// 这里写消息提示的方法
import { ElNotification, ElMessageBox } from 'element-plus'
// 消息提示
export function toast(message: string, type = 'success', dangerouslyUseHTMLString = false) {
  ElNotification({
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
// 输入框
export function showPrompt(tip: string, value: any) {
  return ElMessageBox.prompt(tip, '', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    inputValue: value
  })
}