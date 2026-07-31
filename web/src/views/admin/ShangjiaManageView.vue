<template>
  <div class="manage-page">
    <el-card shadow="hover">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="商家账号">
          <el-input v-model="searchForm.shangjiazhanghao" placeholder="商家账号" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">查询</el-button>
        </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="dataList" stripe border style="width: 100%" class="data-table">
        <el-table-column type="index" label="序号" min-width="60" align="center" />
        <el-table-column prop="shangjiazhanghao" label="商家账号" min-width="120" />
        <el-table-column prop="dianpuming" label="店铺名" min-width="120" />
        <el-table-column prop="lianxidianhua" label="联系电话" min-width="120" />
        <el-table-column prop="dizhi" label="地址" min-width="180" />
      </el-table>

      <el-pagination
        v-model:current-page="page"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        @size-change="loadData"
        @current-change="loadData"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import http from '@/utils/http'

const searchForm = reactive({ shangjiazhanghao: '' })
const dataList = ref<any[]>([])
const loading = ref(false)
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)

const loadData = async () => {
  loading.value = true
  try {
    const { data } = await http.get('shangjia/page', {
      params: { page: page.value, limit: pageSize.value, ...searchForm }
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
  .search-form {
    margin-bottom: 16px;
  }
  .data-table {
    margin-bottom: 16px;
  }
  .el-card {
    border-radius: var(--card-radius);
  }
}
</style>
