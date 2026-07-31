<template>
  <div class="dashboard">
    <div class="welcome-section">
      <h2>欢迎使用 {{ config.projectName }}</h2>
      <p>您好，{{ userStore.username }}！</p>
    </div>

    <div class="stats-grid">
      <el-card v-for="(item, i) in stats" :key="i" class="stat-card" shadow="hover">
        <div class="stat-content">
          <span class="stat-value">{{ item.value }}</span>
          <span class="stat-label">{{ item.label }}</span>
        </div>
        <el-icon class="stat-icon" :style="{ color: item.color }">
          <component :is="item.icon" />
        </el-icon>
      </el-card>
    </div>

    <div class="charts-grid">
      <el-card class="chart-card" shadow="hover">
        <template #header>
          <span>销售趋势</span>
        </template>
        <v-chart :option="lineOption" autoresize style="height: 280px" />
      </el-card>
      <el-card class="chart-card" shadow="hover">
        <template #header>
          <span>分类占比</span>
        </template>
        <v-chart :option="pieOption" autoresize style="height: 280px" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { useUserStore } from '@/stores/user'
import { config } from '@/config'
import { User, Goods, Shop, Money } from '@element-plus/icons-vue'

use([CanvasRenderer, LineChart, PieChart, GridComponent, TooltipComponent, LegendComponent])

const userStore = useUserStore()

const stats = [
  { label: '用户数', value: '-', icon: User, color: '#409EFF' },
  { label: '商品数', value: '-', icon: Goods, color: '#67C23A' },
  { label: '商家数', value: '-', icon: Shop, color: '#E6A23C' },
  { label: '订单数', value: '-', icon: Money, color: '#F56C6C' }
]

const lineOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
  yAxis: { type: 'value' },
  series: [{ data: [120, 200, 150, 280, 220, 300], type: 'line', smooth: true }]
}))

const pieOption = computed(() => ({
  tooltip: { trigger: 'item' },
  legend: { orient: 'vertical', left: 'left' },
  series: [{
    type: 'pie',
    radius: '60%',
    data: [
      { value: 1048, name: '玫瑰' },
      { value: 735, name: '百合' },
      { value: 580, name: '康乃馨' },
      { value: 484, name: '郁金香' },
      { value: 300, name: '其他' }
    ]
  }]
}))
</script>

<style lang="scss" scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.welcome-section {
  background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
  border-radius: var(--card-radius);
  padding: 32px;
  color: #fff;
  box-shadow: var(--card-shadow);

  h2 {
    font-size: 24px;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    opacity: 0.9;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat-card {
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);

  &:hover {
    box-shadow: var(--card-shadow-hover);
  }

  :deep(.el-card__body) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px;
  }

  .stat-content {
    display: flex;
    flex-direction: column;
    gap: 4px;

    .stat-value {
      font-size: 24px;
      font-weight: 600;
      color: #333;
    }

    .stat-label {
      font-size: 14px;
      color: #666;
    }
  }

  .stat-icon {
    font-size: 48px;
    opacity: 0.6;
  }
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.chart-card {
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);

  &:hover {
    box-shadow: var(--card-shadow-hover);
  }
}
</style>
