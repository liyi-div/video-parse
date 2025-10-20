<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { saveHistoryApi, getHistoryApi } from '@/api/parser'

// 解析接口列表（你也可以改成后端返回的）
const apiList = ref([
  { id: 1, name: '接口 1', base: 'https://jx.xymp4.cc/?url=' },
])

// 当前选择的接口和视频地址
const selectedApi = ref(apiList.value[0].id)
const videoUrl = ref('')
const playerUrl = ref('')

// 点击播放
const play = async () => {
  const api = apiList.value.find(a => a.id === selectedApi.value)
  if (!api || !videoUrl.value.trim()) {
    ElMessage.warning('请选择接口并输入视频地址')
    return
  }

  let finalUrl = normalizeUrl(videoUrl.value.trim())
  playerUrl.value = api.base + encodeURIComponent(finalUrl)

  // 保存到后端
  const res = await saveHistoryApi({
    apiId: selectedApi.value,
    videoUrl: finalUrl
  })
  if (res.code) {
    ElMessage.success('播放记录已保存')
  }
}

// 恢复上次历史记录
const restore = async () => {
  const res = await getHistoryApi()
  if (res.code && res.data) {
    selectedApi.value = res.data.apiId
    videoUrl.value = res.data.videoUrl
    const api = apiList.value.find(a => a.id === selectedApi.value)
    if (api && videoUrl.value) {
      playerUrl.value = api.base + encodeURIComponent(videoUrl.value)
    }
  }
}

// 规范化 URL
const normalizeUrl = (raw) => {
  let v = (raw || '').trim()
  if (!v) return ''
  if (v.startsWith('//')) v = 'https:' + v
  if (!/^https?:\/\//i.test(v)) v = 'https://' + v
  return v
}

onMounted(() => {
  restore()
})
</script>

<template>
  <div class="video-parser">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>简易视频解析播放器</span>
        </div>
      </template>

      <!-- 接口选择 & 地址输入 -->
      <el-form inline label-width="80px">
        <el-form-item label="解析接口">
          <el-select v-model="selectedApi" placeholder="请选择接口" style="width: 200px;">
            <el-option
              v-for="item in apiList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="视频地址">
          <el-input
            v-model="videoUrl"
            placeholder="请输入视频地址"
            clearable
            style="width: 400px;"
            @keydown.enter="play"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="play">播放</el-button>
        </el-form-item>
      </el-form>

      <!-- 播放器 -->
      <div class="player-wrapper">
        <iframe
          v-if="playerUrl"
          :src="playerUrl"
          allowfullscreen
          frameborder="0"
          class="player-iframe"
          referrerpolicy="no-referrer"
        ></iframe>
        <div v-else class="player-placeholder">
          请输入视频地址并点击播放
        </div>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.video-parser {
  padding: 20px;
}

.card-header {
  font-size: 18px;
  font-weight: 600;
}

.player-wrapper {
  margin-top: 20px;
  width: 100%;
  height: 70vh;
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  overflow: hidden;
}

.player-iframe {
  width: 100%;
  height: 100%;
  display: block;
  background: #000;
}

.player-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #6b7280;
  font-size: 14px;
}
</style>
