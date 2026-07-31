<template>
  <div class="file-upload">
    <el-upload
      v-if="type === 1"
      ref="uploadRef"
      :action="uploadUrl"
      list-type="picture-card"
      :multiple="multiple"
      :limit="limit"
      :headers="headers"
      :file-list="fileList"
      :on-exceed="handleExceed"
      :on-preview="handlePreview"
      :on-remove="handleRemove"
      :on-success="handleSuccess"
      :on-error="handleError"
      :before-upload="beforeUpload"
    >
      <el-icon><Plus /></el-icon>
      <template #tip>
        <div class="el-upload__tip">{{ tip }}</div>
      </template>
    </el-upload>
    <el-upload
      v-else
      ref="uploadRef"
      :action="uploadUrl"
      drag
      :multiple="multiple"
      :limit="limit"
      :headers="headers"
      :file-list="fileList"
      :on-exceed="handleExceed"
      :on-preview="handlePreview"
      :on-remove="handleRemove"
      :on-success="handleSuccess"
      :on-error="handleError"
      :before-upload="beforeUpload"
    >
      <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
      <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
      <template #tip>
        <div class="el-upload__tip">{{ tip }}</div>
      </template>
    </el-upload>
    <el-dialog v-model="dialogVisible" width="600px" append-to-body>
      <img v-if="type === 1" :src="previewUrl" style="width: 100%" alt="预览" />
      <video v-else-if="type === 2" :src="previewUrl" controls style="width: 100%" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus, UploadFilled } from '@element-plus/icons-vue'
import { config } from '@/config'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    tip?: string
    limit?: number
    multiple?: boolean
    type?: number
    token?: string
  }>(),
  {
    modelValue: '',
    tip: '',
    limit: 3,
    multiple: false,
    type: 1,
    token: ''
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', val: string): void
}>()

// 使用相对路径 - 通过 vite 代理转发
const uploadUrl = computed(() => `${config.baseUrl}/file/upload`)

const headers = computed(() => ({
  Token: props.token || localStorage.getItem('frontToken') || localStorage.getItem('adminToken') || ''
}))

const fileList = ref<Array<{ name: string; url: string }>>([])
const dialogVisible = ref(false)
const previewUrl = ref('')

const initFileList = () => {
  if (props.modelValue) {
    const urls = props.modelValue.split(',')
    fileList.value = urls.map((url, i) => {
      const u = url.trim()
      const displayUrl = u.startsWith('http') ? u : `${config.baseUrl}/${u.replace(/^\//, '')}`
      return { name: `file-${i}`, url: displayUrl }
    })
  } else {
    fileList.value = []
  }
}

watch(() => props.modelValue, initFileList, { immediate: true })

const beforeUpload = () => {}

const handleSuccess = (res: { code?: number; file?: string; msg?: string }, file: { url?: string }, files: Array<{ url?: string }>) => {
  if (res?.code === 0 && res.file) {
    const relativePath = `upload/${res.file}`
    file.url = `${config.baseUrl}/${relativePath}`
    const urlList = files.map(f => {
      const u = f.url || ''
      const m = u.match(/upload\/[^?]+/)
      return m ? m[0] : (u.includes('upload/') ? u.split('?')[0].split('/').slice(-2).join('/') : '')
    }).filter(Boolean)
    emit('update:modelValue', urlList.join(','))
  } else {
    ElMessage.error(res?.msg || '上传失败')
  }
}

const handleRemove = (_file: unknown, files: Array<{ url?: string }>) => {
  const urlList = files
    .map(f => f.url)
    .filter(Boolean)
    .map(u => {
      const m = u?.match(/upload\/[^?]+/)
      return m ? m[0] : u
    })
  emit('update:modelValue', urlList.join(','))
}

const handlePreview = (file: { url?: string }) => {
  previewUrl.value = file.url || ''
  dialogVisible.value = true
}

const handleExceed = () => {
  ElMessage.warning(`最多上传${props.limit}张图片`)
}

const handleError = () => {
  ElMessage.error('文件上传失败')
}
</script>

<style lang="scss" scoped>
.el-upload__tip {
  color: #838fa1;
  font-size: 12px;
}
</style>
