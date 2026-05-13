// sku排列算法
export function cartesianProductOf(...arrays) {
    return arrays.reduce((result, arr) => {
        const ret = []
        result.forEach(prev => arr.forEach(item => {
            ret.push([...prev, item])
        }))
        return ret
    }, [[]])
}