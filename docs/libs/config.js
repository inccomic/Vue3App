let getComponent = (path) => {

    return new Promise((resolve) => {
        import("../" + path + "?_=" + new Date().valueOf()).then((res) => {
            let component = res.default

            let basePath = path.split("/").slice(0, -1).join("/") + "/"

            fetch(basePath + component.template + "?_=" + new Date().valueOf()).then((res) => {
                res.text().then((template) => {
                    component.template = xhtmlToJson.parseTemplate(template).toJson()

                    if (component.style && component.style.content) {
                        fetch(basePath + component.style.content + "?_=" + new Date().valueOf()).then((res) => {
                            res.text().then((style) => {

                                import("./modules/services/SCSS-to-CSS.js").then((res) => {

                                    component.style.content = res.default(style)

                                    resolve({
                                        default: Zipaper.defineElement(component)
                                    })
                                })
                            })
                        })
                    } else {
                        resolve({
                            default: Zipaper.defineElement(component)
                        })
                    }
                })
            })

        })
    })
}

let getDirective = (path) => {
    return new Promise((resolve) => {
        import("../" + path + "?_=" + new Date().valueOf()).then((res) => {
            resolve(Zipaper.defineDirective(res.default))
        })
    })
}

Promise.all([
    getComponent("htmls/App/index.js"),

    // 组件
    getComponent("libs/modules/components/ui-menu/index.js"),
    getComponent("libs/modules/components/ui-code/index.js"),

    // 指令
    getDirective("libs/modules/directives/z-href.js")

]).then(([
    App,
    uiMenu, uiCode,
    zHref
]) => {

    Zipaper.createApp(App.default)
        .use(Zipaper.defineRouter({ // 路由
            routers: [{
                path: "/",
                redirect: "/welcome"
            }, {

                // 介绍
                path: "/welcome",
                component: () => getComponent("htmls/welcome/index.js"),

                children: [
                    {
                        path: "/",
                        redirect: "/what"
                    },
                    {
                        path: "/what",
                        component: () => getComponent("htmls/welcome/what/index.js"),
                    }, {
                        path: "/quickstart-env",
                        component: () => getComponent("htmls/welcome/quickstart-env/index.js"),
                    }, {
                        path: "/quickstart-what",
                        component: () => getComponent("htmls/welcome/quickstart-what/index.js"),
                    }, {
                        path: "/case",
                        component: () => getComponent("htmls/welcome/case/index.js"),
                    }, {
                        path: "/release",
                        component: () => getComponent("htmls/welcome/release/index.js"),
                    }]

            }, {

                // 教程
                path: "/tutorial",
                component: () => getComponent("htmls/tutorial/index.js"),

                children: [
                    {
                        path: "/",
                        redirect: "/what"
                    }, {
                        path: "/what",
                        component: () => getComponent("htmls/tutorial/what/index.js"),
                    }
                ]
            }, {

                // 全局文件
                path: "/collocation",
                component: () => getComponent("htmls/collocation/index.js"),

                children: [
                    {
                        path: "/",
                        redirect: "/what"
                    }, {
                        path: "/what",
                        component: () => getComponent("htmls/collocation/what/index.js"),
                    }
                ]
            }, {

                // 组件
                path: "/component",
                component: () => getComponent("htmls/component/index.js"),

                children: [
                    {
                        path: "/",
                        redirect: "/what"
                    }, {
                        path: "/what",
                        component: () => getComponent("htmls/component/what/index.js"),
                    }
                ]

            }, {

                // API
                path: "/api",
                component: () => getComponent("htmls/api/index.js"),

                children: [
                    {
                        path: "/",
                        redirect: "/what"
                    }, {
                        path: "/what",
                        component: () => getComponent("htmls/api/what/index.js"),
                    },
                    {
                        path: "/navigateTo",
                        component: () => getComponent("htmls/api/router/navigateTo/index.js"),
                    }, {
                        path: "/redirectTo",
                        component: () => getComponent("htmls/api/router/redirectTo/index.js"),
                    }, {
                        path: "/reLaunch",
                        component: () => getComponent("htmls/api/router/reLaunch/index.js"),
                    }, {
                        path: "/switchTab",
                        component: () => getComponent("htmls/api/router/switchTab/index.js"),
                    }, {
                        path: "/navigateBack",
                        component: () => getComponent("htmls/api/router/navigateBack/index.js"),
                    }]
            }, {

                // 插件
                path: "/plugin",
                component: () => getComponent("htmls/plugin/index.js"),

                children: [
                    {
                        path: "/",
                        redirect: "/what"
                    }, {
                        path: "/what",
                        component: () => getComponent("htmls/plugin/what/index.js"),
                    }
                ]
            }]
        }))
        .component("ui-menu", uiMenu.default) // 注册组件
        .component("ui-code", uiCode.default)
        .directive("href", zHref) // 注册指令
        .mount(document.getElementById("root")) // 挂载到页面

})