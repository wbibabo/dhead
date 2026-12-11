<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessageBox } from 'element-plus';

const router=useRouter()
onMounted(()=>{
  router.push('/home')
  ElMessageBox({
    title: '免责声明',
    message: '此网站无真实药名或制药工厂，不能真正购买药品。纯属娱乐，请勿当真！',
    type: 'primary',
  })
})
</script>

<template>
  <el-container>
    <el-header>
      <div style="padding: 10px;" class="bg-black text-white text-left p-3.5 h-15 text-3xl flex items-center gap-4">
        <div style="min-width: 100px;">
          XX制药
        </div>
        <el-menu :default-active="router.currentRoute.value.path" style="flex-grow: 20;" mode="horizontal" background-color="black" text-color="white" :router="true">
          <el-menu-item index="/home">首页</el-menu-item>
          <el-menu-item index="/buy">腚购</el-menu-item>
        </el-menu>
      </div>
    </el-header>
    <el-container>
      <el-container>
        <el-main>
          <router-view></router-view>
        </el-main>
        <el-footer><el-alert title="纯属娱乐，请勿当真！" type="warning" :closable="false"></el-alert></el-footer>
      </el-container>
    </el-container>
  </el-container>
</template>

<style>
.el-header {
  padding: 0px !important;
}
</style>