<template>
    <h2>商品列表</h2>
    <section class="flex items-start justify-items-start gap-2.5 flex-wrap m-3.5 item-center-md">
        <el-card>
            <template #header>大脑灵</template>
            <img style="width: 200px;" src="./../assets/大脑灵.png" width="200" height="132" loading="lazy"
                decoding="async">
            <template #footer><el-button @click="dialogInfo.name = '大脑灵'; dialogInfo.desc = '据说能让你灵光一闪';ElMessageBox({message: '无购买功能，请勿当真！'}); dialog = true"
                    type="primary" link>查看详情</el-button></template>
        </el-card>
        <el-card>
            <template #header>彪彪乐</template>
            <img style="width: 200px;" src="./../assets/彪彪乐.png" width="200" height="132" loading="lazy"
                decoding="async">
            <template #footer><el-button @click="dialogInfo.name = '彪彪乐'; dialogInfo.desc = '据说能让你上课不彪';ElMessageBox({message: '无购买功能，请勿当真！'}); dialog = true"
                    type="primary" link>查看详情</el-button></template>
        </el-card>
    </section>
    <el-dialog :show-close="false" v-model="dialog" :fullscreen="true">
        <template #header>
            <el-page-header @back="dialog = false">
                <template #breadcrumb>
                    <el-breadcrumb separator="/">
                        <el-breadcrumb-item>腚购</el-breadcrumb-item>
                        <el-breadcrumb-item>商品详情</el-breadcrumb-item>
                    </el-breadcrumb>
                </template>
                <template #content>
                    <div class="flex items-center">
                        <span>大脑灵</span>
                    </div>
                </template>
            </el-page-header>
        </template>

        <section class="flex content-between flex-md-col text-center-md">
            <img style="width: 250px;" v-if="dialogInfo.name == '大脑灵'" src="./../assets/大脑灵.png" width="250" height="165"
                loading="lazy" decoding="async">
            <img style="width: 250px;" v-else src="./../assets/彪彪乐.png" width="250" height="165" loading="lazy"
                decoding="async">
            <div class="flex flex-7 flex-col text-left gap-2.5">
                <span class="text-black text-4xl">{{ dialogInfo.name }}</span>
                <div class="tooltip">{{ dialogInfo.desc }}</div>
            </div>
            <div class="flex flex-col gap-3">
                <el-input-number v-model="num" class="min-w-2xs min-h-11" :min="1" />
                <el-tooltip class="box-item" effect="dark" content="无购买功能" placement="top">
                    <el-button type="danger" class="w-2xs min-h-11" @click="ElMessage({
                        message: '纯属娱乐，请勿当真！',
                        type: 'warning'
                    })">腚购</el-button>
                </el-tooltip>
            </div>
        </section>
    </el-dialog>
</template>
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus';
import { reactive, ref } from 'vue'

const dialogInfo = reactive({
    name: '大脑灵',
    desc: ''
})
const dialog = ref(false)
const num = ref(1)
</script>
<style>
@media (max-width: 768px) {
    .flex-md-col {
        flex-direction: column;
    }

    .text-center-md {
        text-align: center;
        align-items: center;
        gap: 25px;
    }

    .item-center-md {
        justify-content: center;
    }
}
</style>