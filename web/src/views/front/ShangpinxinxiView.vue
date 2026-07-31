<template>
  <div class="list-page">
    <el-card shadow="hover">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="鲜花名称">
          <el-input v-model="searchForm.shangpinmingcheng" placeholder="鲜花名称" clearable />
        </el-form-item>
        <el-form-item label="鲜花分类">
          <el-select v-model="searchForm.shangpinfenlei" placeholder="请选择" clearable>
            <el-option v-for="item in fenleiOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">查询</el-button>
        </el-form-item>
      </el-form>

      <el-table
        v-loading="loading"
        :data="dataList"
        stripe
        border
        style="width: 100%"
        class="data-table"
      >
        <el-table-column type="index" label="序号" min-width="60" align="center" />
        <el-table-column prop="shangpinmingcheng" label="鲜花名称" min-width="120" />
        <el-table-column prop="dianpuming" label="店铺名" min-width="120" />
        <el-table-column prop="shangpinfenlei" label="鲜花分类" min-width="100" />
        <el-table-column prop="pinpai" label="品牌" min-width="100" />
        <el-table-column prop="price" label="价格" min-width="80" align="center" />
        <el-table-column prop="fengmian" label="封面" min-width="100" align="center">
          <template #default="{ row }">
            <el-image
              v-if="row.fengmian"
              :src="getImageUrl(row.fengmian)"
              style="width: 60px; height: 60px"
              fit="cover"
            />
            <span v-else>无</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="100" align="center">
          <template #default="{ row }">
            <el-button type="primary" link @click="viewDetail(row)">查看</el-button>
          </template>
        </el-table-column>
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
import { getImageUrl } from '@/utils/image'

const searchForm = reactive({ shangpinmingcheng: '', shangpinfenlei: '' })
const dataList = ref<any[]>([])
const loading = ref(false)
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const fenleiOptions = ref<string[]>([])

const loadData = async () => {
  loading.value = true
  try {
    const { data } = await http.get('shangpinxinxi/page', {
      params: {
        page: page.value,
        limit: pageSize.value,
        ...searchForm
      }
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

const loadFenlei = async () => {
  try {
    const { data } = await http.get('shangpinfenlei/page', { params: { limit: 100 } })
    if (data.code === 0 && data.data?.list) {
      fenleiOptions.value = [...new Set(data.data.list.map((x: any) => x.fenleiming).filter(Boolean))]
    }
  } catch (_) {}
}

const viewDetail = (row: any) => {
  console.log('view', row)
}

onMounted(() => {
  loadFenlei()
  loadData()
})
</script>

<style lang="scss" scoped>
.list-page {
  .search-form {
    margin-bottom: 16px;
  }

  .data-table {
    margin-bottom: 16px;
  }

  .el-card {
    border-radius: var(--card-radius);
    box-shadow: var(--card-shadow);
  }
}
</style>
