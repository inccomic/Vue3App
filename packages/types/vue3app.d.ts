interface Vue3AppType {

    /**
     * 保留当前页面，跳转到应用内的某个页面
     */
    navigateTo({

        /**
         * 路由地址
         */
        url: string

    }): void

    /**
     * 关闭当前页面，跳转到应用内的某个页面
     */
    redirectTo({

        /**
         * 路由地址
         */
        url: string

    }): void

    /**
     * 关闭所有页面，打开到应用内的某个页面
     */
    reLaunch({

        /**
         * 路由地址
         */
        url: string

    }): void

    /**
     * 跳转到 tabBar 页面，并关闭其他所有非 tabBar 页面
     */
    switchTab({

        /**
         * 路由地址
         */
        url: string

    }): void

    /**
     * 关闭当前页面，返回上一页面或多级页面
     */
    navigateBack({

        /**
         * 返回的页面数
         */
        delta: number = 1

    }): void

}

/**
 * Vue3App 全局Api
 */
declare const vue3app: Vue3AppType