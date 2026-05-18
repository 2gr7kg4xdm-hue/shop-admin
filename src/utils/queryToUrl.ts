// 把query参数转为url编码
export const queryToUrl = (query: Record<string, any> = {}) => {
  let q = []
  for (const key in query) {
    if (query[key]) {
      q.push(`${key}=${encodeURIComponent(query[key])}`)
    }
  }
  const r = q.join('&')
  return r ? ('?' + r) : ''
}