import { supabase } from '@/utils/supabase'

/**
 * 保存播放记录
 * @param {Object} data
 * @param {number} data.apiId
 * @param {string} data.videoUrl
 */
export async function saveHistoryApi({ apiId, videoUrl }) {
  try {
    const { error } = await supabase
      .from('play_history')
      .insert([{ api_id: apiId, video_url: videoUrl }])

    if (error) throw error

    return { code: 1, msg: 'ok' }
  } catch (e) {
    console.error('❌ 保存失败', e)
    return { code: 0, msg: e.message }
  }
}

/**
 * 获取最近一次播放记录
 */
export async function getHistoryApi() {
  try {
    const { data, error } = await supabase
      .from('play_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (error) throw error

    if (data) {
      return {
        code: 1,
        data: {
          apiId: data.api_id,
          videoUrl: data.video_url
        }
      }
    } else {
      return { code: 0, data: null }
    }
  } catch (e) {
    console.error('❌ 获取记录失败', e)
    return { code: 0, msg: e.message }
  }
}
