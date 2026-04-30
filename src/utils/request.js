import axios from "axios"
import { useUserStore } from '@/store/user'
import { toast } from '@/utils/message.js'
// 创建axios实例(配置基地址和超时时间)
const request = axios.create({
  baseURL: '/api',
  timeout: 5000
})

// 添加请求拦截器
request.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  config.headers['Content-Type'] = 'application/json'
  const userStore = useUserStore()
  const token = userStore.token
  // 如果有token,请求头里面携带token
  if(token) {
    config.headers['token'] = token
  }
  return config;
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error);
});

// 添加响应拦截器
request.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么
  return response.data
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  if (error?.response?.status === 401) {
    const userStore = useUserStore()
    userStore.logoutClear()
    toast(error?.response?.data?.msg || "请求失败", "error")
    setTimeout(() => location.reload(), 500)
  } else {
    toast(error?.response?.data?.msg || "请求失败", "error")
  }
  return Promise.reject(error);
});
// 导出
export default request