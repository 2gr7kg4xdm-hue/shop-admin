import axios from "axios"

// 创建axios实例(配置基地址和超时时间)
const request = axios.create({
  baseURL: '/api',
  timeout: 5000
})
// 导出
export default request