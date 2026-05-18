// sku排列算法
export function cartesianProductOf<T>(...arrays: T[][]): T[][] {
    return arrays.reduce((result, arr) => {
        const ret: T[][] = []
        result.forEach(prev => arr.forEach(item => {
            ret.push([...prev, item])
        }))
        return ret
    }, [[] as T[]])
}