import { onMounted, computed, reactive, ref } from "vue"
import { toast } from '@/utils/message'
// 搜索、重置、修改
export function useInitTable(opt: any = {}) {
  let searchForm = null
  let resetSearchForm = null
  if(opt.searchForm) {
    searchForm = reactive({ ...opt.searchForm })
    resetSearchForm = () => {
      for (const key in opt.searchForm) {
        searchForm[key] = opt.searchForm[key]
      }
      getData()
    }
  }

  const tableData = ref([])
  // 加载动画
  const loading = ref(false)
  // 分页
  const currentPage = ref(1)
  const total = ref(0)
  const limit = ref(10)
  // 获取数据
  const getData = async (page: number = 1) => {
    // 切换页数
    if (typeof page === 'number') {
      currentPage.value = page
    }
    loading.value = true
    try {
      const res = await opt.getList(currentPage.value, searchForm)
      if (opt.onGetListSuccess && typeof opt.onGetListSuccess === 'function') {
        opt.onGetListSuccess(res)
      }
      else {
        total.value = res.data.totalCount
        tableData.value = res.data.list
      }
      
    } catch {
      toast('获取公告数据失败', 'error')
    } finally {
      loading.value = false
    }
  }
  onMounted(() => getData())
  // 删除
  const handleDelete = async (id: number) => {
    try {
      await opt.delete(id)
      toast('删除成功')
      getData(1)
    } catch {
      toast('删除失败', 'error')
    }
  }

  // 修改状态
  const handleManagerStatus = async (status: number, row: any) => {
    row.statusLoading = true
    try {
      await opt.updateStatus(row.id, status)
      toast('修改状态成功')
      if (opt.onUpdateStatusSuccess && typeof opt.onUpdateStatusSuccess === 'function') {
        opt.onUpdateStatusSuccess()
      } else {
        row.status = status
      }
    } finally {
      row.statusLoading = false
    }
  }

  // 选中的规格id
  const multiSectionIds = ref<any[]>([])
  const handleSectionChange = (e: any) => {
    multiSectionIds.value = e.map(item => item.id)
  }
  const tableRef = ref(null)
  // 批量删除
  const handleMultiDelete = async () => {
    await opt.delete(multiSectionIds.value)
    toast('删除成功')
    if (tableRef.value) {
      // 清空选中
      tableRef.value.clearSelection()
    }
    getData()
  }
  // 批量改变状态
  const handleMultiUpdateStatus = async (status: any) => {
    await opt.updateStatus(multiSectionIds.value, status)
    toast('修改状态成功')
    if (tableRef.value) {
      // 清空选中
      tableRef.value.clearSelection()
    }
    getData()
  }
  return {
    multiSectionIds,
    searchForm,
    resetSearchForm,
    tableData,
    loading,
    currentPage,
    total,
    limit,
    getData,
    handleDelete,
    handleManagerStatus,
    handleSectionChange,
    tableRef,
    handleMultiDelete,
    handleMultiUpdateStatus
  }
}

// 新增和修改功能
export function useInitForm(opt: any = {}) {
  // 新增
  const formDrawerRef = ref(null)
  const formRef = ref(null)
  const form = ref({})
  const rules = opt.rules
  const editId = ref(0)
  // 重置表单
  const resetForm = () => {
    if (formRef.value) formRef.value.clearValidate()
    form.value = { ...opt.form }
  }
  // 新增
  const handleCreate = () => {
    editId.value = 0
    formDrawerRef.value.open()
    resetForm()
  }

  const drawerTitle = computed(() => editId.value ? "修改" : '新增')
  // 提交
  const handleSubmit = () => {
    formRef.value.validate(async (valid) => {
      if (!valid) return
      // 声明将要传入的参数
      const body = ref<any>(null)
      if (opt.beforeSubmit && typeof opt.beforeSubmit === 'function') {
        // 转换为时间戳
        body.value = opt.beforeSubmit(form.value)
      } else {
        body.value = { ...form.value }
      }
      formDrawerRef.value.showLoading()
      try {
        await (editId.value ? opt.update(editId.value, form.value) : opt.create(body.value))
        toast(drawerTitle.value + '成功')
        opt.getData(editId.value ? false : 1)
        formDrawerRef.value.close()
      } finally {
        formDrawerRef.value.hideLoading()
      }
    })
  }
  // 修改
  const handleEdit = (row: any) => {
    formDrawerRef.value.open()
    editId.value = row.id
    resetForm()
    for(const key in row) {
      form.value[key] = row[key]
    }
  }
  return {
    formDrawerRef,
    formRef,
    form,
    rules,
    editId,
    drawerTitle,
    resetForm,
    handleCreate,
    handleSubmit,
    handleEdit,
  }
}