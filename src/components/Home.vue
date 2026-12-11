<template>
    <div class="flex flex-col gap-5">
        <section class="bg-black flex justify-center items-center text-white flex-col h-59">
            <span class="text-5xl">XX制药</span>
            <div class="tooltip text-gray-400">用脚做好药</div>
            <el-button type="primary" style="margin-top: 20px;" @click="handleOnBuy">立即腚购</el-button>
        </section>
        <section class="flex flex-col gap-5 bg-blue-300 p-5" @click="handleOnOlds">
            <div class="flex items-start text-3xl">Olds 旧闻</div>
            <div class="flex flex-col gap-2">
                <div class="flex flex-row">
                    <img style="height: 120px;" src="./../assets/大脑灵V2.png" width="181" height="120" fetchpriority="high" decoding="async"/>
                    <div class="flex flex-col flex-5 text-left">
                        <span class="text-3xl text-black">大脑灵V2准备发售</span>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>
<script lang="ts" setup>
import { ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router';

const router = useRouter()

const handleOnOlds = () => {
    ElMessageBox({
        title: '网站信息',
        message: '此项目使用Vue3+Vite制作。\n注：此网站无真实药名或制药工厂，不能真正购买药品。纯属娱乐，请勿当真！',
        type: 'primary',
    })
}

const handleOnBuy = () => {
    router.push('/buy')
}
</script>