import { createRouter, createWebHashHistory } from "vue-router";
import Buy from "./Buy.vue";
import Home from "./Home.vue";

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
