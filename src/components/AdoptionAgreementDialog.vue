<template>
  <el-dialog
    :model-value="visible"
    @update:model-value="handleVisibleUpdate"
    title="宠物领养协议"
    width="600px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <div class="agreement-content">
      <div class="agreement-header">
        <el-icon size="32" color="#409EFF"><Document /></el-icon>
        <h3>宠物领养协议</h3>
      </div>

      <div class="agreement-body">
        <div class="agreement-section">
          <h4>第一条 领养双方</h4>
          <p>1.1 领养方（以下简称"甲方"）：自愿申请领养宠物的自然人。</p>
          <p>1.2 送养方（以下简称"乙方"）：本宠物领养平台，负责宠物的送养事宜。</p>
        </div>

        <div class="agreement-section">
          <h4>第二条 甲方权利与义务</h4>
          <p>2.1 甲方承诺对所领养宠物进行爱护和照顾，不得遗弃、虐待或伤害宠物。</p>
          <p>2.2 甲方应按时为宠物提供食物、饮水、住所和必要的医疗保健。</p>
          <p>2.3 甲方应定期为宠物进行疫苗接种和驱虫，确保宠物健康。</p>
          <p>2.4 甲方如因特殊原因无法继续饲养宠物，应及时与乙方联系，协商解决办法，不得私自转送或遗弃。</p>
          <p>2.5 甲方有权了解宠物的健康状况、性格特点等相关信息。</p>
        </div>

        <div class="agreement-section">
          <h4>第三条 乙方权利与义务</h4>
          <p>3.1 乙方应向甲方如实告知宠物的健康状况、性格特点等相关信息。</p>
          <p>3.2 乙方有权对甲方的饲养情况进行回访和监督。</p>
          <p>3.3 如发现甲方存在虐待、遗弃宠物等行为，乙方有权收回宠物。</p>
          <p>3.4 乙方应为甲方提供必要的养宠咨询和指导。</p>
        </div>

        <div class="agreement-section">
          <h4>第四条 协议的生效与终止</h4>
          <p>4.1 本协议自甲方提交领养申请并获得批准之日起生效。</p>
          <p>4.2 如甲方违反本协议约定，乙方有权终止本协议并收回宠物。</p>
          <p>4.3 双方协商一致，可以终止本协议。</p>
        </div>

        <div class="agreement-section">
          <h4>第五条 其他约定</h4>
          <p>5.1 本协议未尽事宜，双方可另行协商约定。</p>
          <p>5.2 因本协议产生的争议，双方应友好协商解决；协商不成的，可向乙方所在地人民法院提起诉讼。</p>
        </div>

        <div class="agreement-warning">
          <el-icon color="#E6A23C"><Warning /></el-icon>
          <span>请您仔细阅读以上协议内容，确认您已充分理解并同意遵守所有条款。</span>
        </div>
      </div>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">我再想想</el-button>
        <el-button type="primary" @click="handleConfirm">
          <el-icon><Check /></el-icon>
          我已阅读并同意
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { Document, Warning, Check } from '@element-plus/icons-vue'

defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:visible', 'confirm'])

function handleVisibleUpdate(val) {
  emit('update:visible', val)
}

function handleClose() {
  emit('update:visible', false)
}

function handleConfirm() {
  emit('confirm')
  emit('update:visible', false)
}
</script>

<style lang="scss" scoped>
.agreement-content {
  max-height: 400px;
  overflow-y: auto;
}

.agreement-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;

  h3 {
    margin: 0;
    font-size: 18px;
    color: #303133;
  }
}

.agreement-body {
  padding-right: 10px;
}

.agreement-section {
  margin-bottom: 20px;

  h4 {
    font-size: 15px;
    color: #303133;
    margin: 0 0 10px 0;
    font-weight: 600;
  }

  p {
    font-size: 14px;
    line-height: 1.8;
    color: #606266;
    margin: 0 0 6px 0;
    padding-left: 16px;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8px;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: #c0c4cc;
    }
  }
}

.agreement-warning {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 16px;
  background: #fdf6ec;
  border-radius: 8px;
  margin-top: 20px;

  span {
    font-size: 14px;
    color: #e6a23c;
    line-height: 1.6;
  }
}
</style>
