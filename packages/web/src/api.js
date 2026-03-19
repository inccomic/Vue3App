export default function (router) {
    return {

        // 保留当前页面，跳转到应用内的某个页面
        navigateTo(params) {
            router.push(params.url)
        },

        // 关闭当前页面，跳转到应用内的某个页面
        redirectTo(params) {
            router.replace(params.url)
        },

        // 关闭所有页面，打开到应用内的某个页面
        reLaunch(params) {
            router.replace(params.url)
        },

        // 跳转到 tabBar 页面，并关闭其他所有非 tabBar 页面
        switchTab(params) {
            router.replace(params.url)
        },

        // 关闭当前页面，返回上一页面或多级页面
        navigateBack(params) {
            router.go(-(params.delta || 1))
        }
    }
}