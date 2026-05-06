import { onMounted, reactive, ref } from "vue"

export function useInitTable(opt = {}) {
  // // 搜索
  // const searchForm = ref({
  //   keyword: ''
  // })
  // // 重置
  // const resetSearchForm = () => {
  //   searchForm.value.keyword = ''
  //   getData()
  // }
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
  const getData = async (page = null) => {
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
  return {
    searchForm,
    resetSearchForm,
    tableData,
    loading,
    currentPage,
    total,
    limit,
    getData
  }
}