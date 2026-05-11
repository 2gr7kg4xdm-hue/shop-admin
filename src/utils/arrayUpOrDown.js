// 上移
export const arrayToUp = (arr, index) => {
  swapArray(arr, index, index - 1)
}
// 下移
export const arrayToDown = (arr, index) => {
  swapArray(arr, index, index + 1)
}

// 交换数组中值的方法
const swapArray = (arr, index1, index2) => {
  arr[index1] = arr.splice(index2, 1, arr[index1])[0]
  return arr
}