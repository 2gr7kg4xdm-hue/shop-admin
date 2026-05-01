import { getLogoutAPI, updatePasswordAPI } from '@/api/manager'
import { showModel, toast } from '@/utils/message'
import { useUserStore } from '@/store/user.js'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
// 修改密码的函数
export function useRepassoword() {
  const userStore = useUserStore()
  const router = useRouter()
  const form = ref({
    oldpassword: '',
    password: '',
    repassword: ''
  })
  // 创建规则对象
  const rules = {
    oldpassword: [
      { required: true, message: '旧密码不能为空', trigger: 'blur' },
    ],
    password: [
      { required: true, message: '新密码不能为空', trigger: 'blur' },
      { min: 3, max: 5, message: '密码长度3-5个字符', trigger: 'blur' },
    ],
    repassword: [
      { required: true, message: '确认密码不能为空', trigger: 'blur' },
      { min: 3, max: 5, message: '密码长度3-5个字符', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          if (value !== form.value.password) {
            callback(new Error('两次密码输入不一致'))
          } else {
            callback()
          }
        },
        trigger: 'blur'
      },
    ]
  }
  // 创建表单对象
  const formRef = ref(null)
  // 点击登录时表单校验
  const onSubmit = () => {
    formRef.value.validate(async (valid) => {
      if (!valid) {
        return false
      } else {
        formDrawerRef.value.showLoading()
        try {
          await updatePasswordAPI(form.value)
          // 提示修改密码成功
          toast('修改密码成功')
          // 清除token和管理员信息
          userStore.logoutClear()
          // 跳转登录页
          router.push('/login')
        } catch (error) {
          // 错误提示由响应拦截器统一处理
        } finally {
          formDrawerRef.value.hideLoading()
        }
      }
    })
  }
  const formDrawerRef = ref(null)
  const openRepasswordDrawer = () => formDrawerRef.value.open()
  return {
    form,
    rules,
    formRef,
    onSubmit,
    formDrawerRef,
    openRepasswordDrawer
  }
}
// 退出登录的函数
export function useLogout () {
  const userStore = useUserStore()
  const router = useRouter()
  const logout = () => {
    showModel('你确定要退出登录吗').then(() => {
      getLogoutAPI().finally(() => {
        // 清除token和管理员信息
        userStore.logoutClear()
        // 跳转登录页
        router.push('/login')
        // 提示登录成功
        toast('退出登录成功')
      })
    }).catch(() => {
    })
  }
  return {
    logout
  }
}