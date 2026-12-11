import { createRouter, createWebHashHistory } from "vue-router";
import Home from "./Home.vue";

// 购买页按需加载，不进首屏包
const Buy = () => import("./Buy.vue");

const routes=[
    {
        path:'/home',
        component:Home
    },{
        path:'/buy',
        component:Buy
    }
]
export const router=createRouter({
    history:createWebHashHistory(),
    routes:routes
})
