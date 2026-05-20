<template>
  <div class="my-applications-page">
    <div class="page-container">
      <div class="page-header">
        <h1>我的申请</h1>
        <p>共 {{ applicationList.length }} 条申请记录</p>
      </div>

      <div v-if="applicationList.length > 0" class="application-list">
        <el-card
          v-for="app in applicationList"
          :key="app.id"
          class="application-card"
          shadow="hover"
        >
          <div class="card-body">
            <div class="pet-info">
              <img :src="app.pet.image" :alt="app.pet.name" class="pet-avatar" />
              <div class="pet-detail">
                <div class="pet-name-row">
                  <h3>{{ app.pet.name }}</h3>
                  <el-tag :type="getStatusType(app.status)" size="small" effect="dark">
                    {{ getStatusText(app.status) }}
                  </el-tag>
                </div>
                <p class="pet-meta">{{ app.pet.breed }} · {{ app.pet.age }} · {{ app.pet.gender }}</p>
                <p class="apply-time">
                  <el-icon size="14"><Clock /></el-icon>
                  申请时间：{{ formatDate(app.createdAt) }}
                </p>
              </div>
            </div>

            <div class="applicant-info">
              <h4>申请人信息</h4>
              <div class="info-grid">
                <div class="info-item">
                  <span class="label">姓名：</span>
                  <span class="value">{{ app.applicantInfo.name }}</span>
                </div>
                <div class="info-item">
                  <span class="label">电话：</span>
                  <span class="value">{{ app.applicantInfo.phone }}</span>
                </div>
                <div class="info-item">
                  <span class="label">邮箱：</span>
                  <span class="value">{{ app.applicantInfo.email }}</span>
                </div>
                <div class="info-item">
                  <span class="label">城市：</span>
                  <span class="value">{{ app.applicantInfo.city }}</span>
                </div>
                <div class="info-item">
                  <span class="label">住房：</span>
                  <span class="value">{{ getHousingTypeText(app.applicantInfo.housingType) }}</span>
                </div>
                <div class="info-item">
                  <span class="label">养宠经验：</span>
                  <span class="value">{{ app.applicantInfo.hasExperience === 'yes' ? '有' : '无' }}</span>
                </div>
              </div>
            </div>

            <div class="application-reason">
              <h4>领养原因</h4>
              <p>{{ app.applicantInfo.reason }}</p>
            </div>

            <div class="card-actions">
              <el-button
                v-if="app.status === 'pending'"
                type="danger"
                size="small"
                @click="handleCancel(app.id)"
              >
                <el-icon><Delete /></el-icon>
                取消申请
              </el-button>
              <el-button type="primary" size="small" @click="handleViewDetail(app)">
                <el-icon><View /></el-icon>
                查看详情
              </el-button>
            </div>
          </div>
        </el-card>
      </div>

      <el-empty
        v-else
        description="还没有提交过领养申请"
        image-size="100"
      >
        <template #description>
        还没有提交过领养申请
        </template>
        <el-button type="primary" @click="$router.push('/')">
          去发现可爱的宠物
        </el-button>
      </el-empty>

      <el-dialog
        v-model="detailDialogVisible"
        title="申请详情"
        width="600px"
      >
        <div v-if="currentApplication" class="detail-content">
          <div class="detail-pet-info">
            <img :src="currentApplication.pet.image" :alt="currentApplication.pet.name" class="detail-pet-avatar" />
            <div>
              <h3>{{ currentApplication.pet.name }}</h3>
              <p>{{ currentApplication.pet.breed }} · {{ currentApplication.pet.age }}</p>
              <el-tag :type="getStatusType(currentApplication.status)" effect="dark">
                {{ getStatusText(currentApplication.status) }}
              </el-tag>
            </div>
          </div>

          <el-divider />

          <h4>基本信息</h4>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="姓名">{{ currentApplication.applicantInfo.name }}</el-descriptions-item>
            <el-descriptions-item label="电话">{{ currentApplication.applicantInfo.phone }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ currentApplication.applicantInfo.email }}</el-descriptions-item>
            <el-descriptions-item label="城市">{{ currentApplication.applicantInfo.city }}</el-descriptions-item>
            <el-descriptions-item label="住房类型">{{ getHousingTypeText(currentApplication.applicantInfo.housingType) }}</el-descriptions-item>
            <el-descriptions-item label="每天陪伴时间">{{ getDailyTimeText(currentApplication.applicantInfo.dailyTime) }}</el-descriptions-item>
            <el-descriptions-item label="养宠经验">{{ currentApplication.applicantInfo.hasExperience === 'yes' ? '有' : '无' }}</el-descriptions-item>
            <el-descriptions-item label="其他宠物">{{ currentApplication.applicantInfo.hasOtherPets === 'yes' ? '有' : '无' }}</el-descriptions-item>
          </el-descriptions>

          <el-divider />

          <h4>领养原因</h4>
          <p class="detail-text">{{ currentApplication.applicantInfo.reason }}</p>

          <el-divider />

          <h4>对宠物的承诺</h4>
          <p class="detail-text">{{ currentApplication.applicantInfo.commitment }}</p>

          <el-divider />

          <p class="time-info">
            <el-icon><Clock /></el-icon>
            申请时间：{{ formatDate(currentApplication.createdAt) }}
          </p>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePetStore } from '@/store/petStore'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Clock, Delete, View } from '@element-plus/icons-vue'

const petStore = usePetStore()
const { applicationList, cancelApplication } = petStore

const detailDialogVisible = ref(false)
const currentApplication = ref(null)

function getStatusType(status) {
  const statusMap = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger'
  }
  return statusMap[status] || 'info'
}

function getStatusText(status) {
  const statusMap = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return statusMap[status] || '未知'
}

function getHousingTypeText(type) {
  const typeMap = {
    own: '自有住房',
    rent: '租房',
    family: '与家人同住',
    other: '其他'
  }
  return typeMap[type] || type
}

function getDailyTimeText(time) {
  const timeMap = {
    less2: '2小时以下',
    '2to4': '2-4小时',
    '4to8': '4-8小时',
    more8: '8小时以上'
  }
  return timeMap[time] || time
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

async function handleCancel(id) {
  try {
    await ElMessageBox.confirm(
      '确定要取消这条领养申请吗？',
      '取消确认',
      {
        confirmButtonText: '确定取消',
        cancelButtonText: '再想想',
        type: 'warning'
      }
    )
    cancelApplication(id)
    ElMessage.success('申请已取消')
  } catch {
  }
}

function handleViewDetail(app) {
  currentApplication.value = app
  detailDialogVisible.value = true
}
</script>

<style lang="scss" scoped>
.my-applications-page {
  padding-bottom: 40px;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  h1 {
    font-size: 28px;
    margin: 0 0 8px 0;
    color: #303133;
  }

  p {
    margin: 0;
    color: #909399;
    font-size: 14px;
  }
}

.application-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.application-card {
  border-radius: 12px;

  :deep(.el-card__body) {
    padding: 0;
  }
}

.card-body {
  padding: 24px;
}

.pet-info {
  display: flex;
  gap: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #ebeef5;
  margin-bottom: 20px;
}

.pet-avatar {
  width: 100px;
  height: 100px;
  border-radius: 12px;
  object-fit: cover;
  flex-shrink: 0;
}

.pet-detail {
  flex: 1;

  .pet-name-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;

    h3 {
      margin: 0;
      font-size: 20px;
      color: #303133;
    }
  }

  .pet-meta {
    margin: 0 0 8px 0;
    color: #606266;
    font-size: 14px;
  }

  .apply-time {
    margin: 0;
    color: #909399;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.applicant-info {
  margin-bottom: 20px;

  h4 {
    font-size: 15px;
    color: #303133;
    margin: 0 0 12px 0;
  }
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;

  .info-item {
    font-size: 14px;
    color: #606266;

    .label {
      color: #909399;
    }
  }
}

.application-reason {
  margin-bottom: 20px;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;

  h4 {
    font-size: 15px;
    color: #303133;
    margin: 0 0 8px 0;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #606266;
    line-height: 1.6;
  }
}

.card-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #ebeef5;
}

.detail-content {
  h4 {
    font-size: 15px;
    color: #303133;
    margin: 0 0 12px 0;
  }
}

.detail-pet-info {
  display: flex;
  gap: 20px;
  align-items: center;

  .detail-pet-avatar {
    width: 80px;
    height: 80px;
    border-radius: 12px;
    object-fit: cover;
  }

  h3 {
    margin: 0 0 6px 0;
    font-size: 18px;
    color: #303133;
  }

  p {
    margin: 0 0 8px 0;
    color: #606266;
    font-size: 14px;
  }
}

.detail-text {
  font-size: 14px;
  line-height: 1.8;
  color: #606266;
  margin: 0;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 8px;
}

.time-info {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #909399;
  font-size: 13px;
  margin: 0;
}
</style>
