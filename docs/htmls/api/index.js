export default {
    template: "index.html",
    data() {
        return {
            menuList: [{
                label: "概述",
                page: "what"
            }, {
                label: "页面和路由",
                children: [{
                    label: "vue3app.navigateTo",
                    page: "navigateTo"
                }, {
                    label: "vue3app.redirectTo",
                    page: "redirectTo"
                }, {
                    label: "vue3app.reLaunch",
                    page: "reLaunch"
                }, {
                    label: "vue3app.switchTab",
                    page: "switchTab"
                }, {
                    label: "vue3app.navigateBack",
                    page: "navigateBack"
                }]
            }]
        }
    },
    style: {
        content: "index.scss",
    }
}