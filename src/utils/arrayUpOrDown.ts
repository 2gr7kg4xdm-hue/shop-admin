// 上移
export const arrayToUp = <T>(arr: T[], index: number) => {
  swapArray(arr, index, index - 1)
}
// 下移
export const arrayToDown = <T>(arr: T[], index: number) => {
  swapArray(arr, index, index + 1)
}

// 交换数组中值的方法
const swapArray = <T>(arr: T[], index1: number, index2: number) => {
  arr[index1] = arr.splice(index2, 1, arr[index1])[0]
  return arr
}