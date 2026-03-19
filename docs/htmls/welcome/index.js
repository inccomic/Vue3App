export default {
    template: "index.html",
    data() {
        return {
            menuList: [{
                label: "什么是Vue3App？",
                page: "what"
            }, {
                label: "快速上手",
                children: [{
                    label: "如何快速搭建开发环境？",
                    page: "quickstart-env"
                }, {
                    label: "必要的说明",
                    page: "quickstart-what"
                }]
            }, {
                label: "案例",
                page: "case"
            }, {
                label: "更新日志",
                page: "release"
            }]
        }
    },
    style: {
        content: "index.scss",
    }
}