<template>
  <div class="manage-page">
    <el-card shadow="hover">
      <el-table v-loading="loading" :data="dataList" stripe border style="width: 100%" class="data-table">
        <el-table-column type="index" label="序号" min-width="60" align="center" />
        <el-table-column prop="biaoti" label="标题" min-width="200" />
        <el-table-column prop="fabushijian" label="发布时间" min-width="160" />
      </el-table>

      <el-pagination
        v-model:current-page="page"
        v-model:page-size="pageSize"
        :total="total"
        layout="total, prev, pager, next"
        @current-change="loadData"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import http from '@/utils/http'

const dataList = ref<any[]>([])
const loading = ref(false)
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)

const loadData = async () => {
  loading.value = true
  try {
    const { data } = await http.get('gonggaoxinxi/page', {
      params: { page: page.value, limit: pageSize.value }
    })
    if (data.code === 0) {
      dataList.value = data.data?.list || []
      total.value = data.data?.total || 0
    }
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>

<style lang="scss" scoped>
.manage-page {
  .data-table {
    margin-bottom: 16px;
  }
  .el-card {
    border-radius: var(--card-radius);
  }
}
</style>
