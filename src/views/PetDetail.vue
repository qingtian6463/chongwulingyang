<template>
  <div class="pet-detail-page">
    <div class="page-container">
      <div v-if="pet" class="detail-content">
        <div class="back-btn" @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          <span>返回列表</span>
        </div>

        <el-row :gutter="30">
          <el-col :xs="24" :md="10">
            <div class="pet-image-wrapper">
              <img :src="pet.image" :alt="pet.name" class="pet-main-image" />
              <div class="favorite-badge" @click="handleFavorite">
                <el-icon :size="24" :color="isFavorite(pet.id) ? '#F56C6C' : '#C0C4CC'">
                  <Star :fill="isFavorite(pet.id) ? '#F56C6C' : 'none'" />
                </el-icon>
                <span>{{ isFavorite(pet.id) ? '已收藏' : '收藏' }}</span>
              </div>
            </div>
          </el-col>

          <el-col :xs="24" :md="14">
            <div class="pet-info">
              <div class="pet-title">
                <h1>{{ pet.name }}</h1>
                <el-tag :type="pet.gender === '公' ? 'primary' : 'danger'" size="large">
                  {{ pet.gender === '公' ? '♂ 公' : '♀ 母' }}
                </el-tag>
              </div>

              <div class="pet-type-info">
                <span class="type-badge">{{ pet.type === 'cat' ? '🐱 猫咪' : '🐶 狗狗' }}</span>
                <span class="breed">{{ pet.breed }}</span>
              </div>

              <div class="pet-basic-info">
                <div class="info-item">
                  <el-icon color="#409EFF"><Calendar /></el-icon>
                  <span>年龄：{{ pet.age }}</span>
                </div>
                <div class="info-item">
                  <el-icon color="#E6A23C"><Picture /></el-icon>
                  <span>颜色：{{ pet.color }}</span>
                </div>
                <div class="info-item">
                  <el-icon color="#67C23A"><Goods /></el-icon>
                  <span>体重：{{ pet.weight }}</span>
                </div>
                <div class="info-item">
                  <el-icon color="#909399"><Location /></el-icon>
                  <span>位置：{{ pet.location }}</span>
                </div>
              </div>

              <div class="pet-status">
                <div class="status-item">
                  <el-icon :color="pet.vaccinated ? '#67C23A' : '#F56C6C'">
                    <CircleCheck v-if="pet.vaccinated" />
                    <CircleClose v-else />
                  </el-icon>
                  <span>已接种疫苗</span>
                </div>
                <div class="status-item">
                  <el-icon :color="pet.neutered ? '#67C23A' : '#F56C6C'">
                    <CircleCheck v-if="pet.neutered" />
                    <CircleClose v-else />
                  </el-icon>
                  <span>已绝育</span>
                </div>
              </div>

              <div class="pet-personality">
                <h3>性格特点</h3>
                <div class="tags-wrapper">
                  <el-tag
                    v-for="(tag, index) in pet.personality"
                    :key="index"
                    size="large"
                    effect="light"
                    type="success"
                    class="personality-tag"
                  >
                    {{ tag }}
                  </el-tag>
                </div>
              </div>

              <div class="pet-description">
                <h3>关于{{ pet.name }}</h3>
                <p>{{ pet.description }}</p>
              </div>

              <div class="action-buttons">
                <el-button
                  type="primary"
                  size="large"
                  class="adopt-btn"
                  @click="goToAdoptForm"
                >
                  <el-icon><User /></el-icon>
                  申请领养
                </el-button>
                <el-button
                  size="large"
                  :type="isFavorite(pet.id) ? 'danger' : 'default'"
                  @click="handleFavorite"
                >
                  <el-icon>
                    <Star :fill="isFavorite(pet.id) ? 'currentColor' : 'none'" />
                  </el-icon>
                  {{ isFavorite(pet.id) ? '取消收藏' : '收藏' }}
                </el-button>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>

      <el-empty v-else description="没有找到该宠物信息" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePetStore } from '@/store/petStore'
import {
  ArrowLeft,
  Star,
  Calendar,
  Picture,
  Goods,
  Location,
  CircleCheck,
  CircleClose,
  User
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const petStore = usePetStore()

const pet = computed(() => petStore.getPetById(route.params.id))
const { toggleFavorite, isFavorite } = petStore

function goBack() {
  router.push('/')
}

function handleFavorite() {
  if (pet.value) {
    toggleFavorite(pet.value.id)
  }
}

function goToAdoptForm() {
  if (pet.value) {
    router.push(`/adopt/${pet.value.id}`)
  }
}
</script>

<style lang="scss" scoped>
.pet-detail-page {
  padding-bottom: 40px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #606266;
  cursor: pointer;
  margin-bottom: 20px;
  font-size: 14px;
  transition: color 0.3s;

  &:hover {
    color: #409EFF;
  }
}

.detail-content {
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.pet-image-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
}

.pet-main-image {
  width: 100%;
  height: 400px;
  object-fit: cover;
  display: block;
}

.favorite-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(255, 255, 255, 0.95);
  padding: 8px 16px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}

.pet-info {
  padding-left: 20px;

  @media (max-width: 768px) {
    padding-left: 0;
    margin-top: 20px;
  }
}

.pet-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;

  h1 {
    font-size: 32px;
    margin: 0;
    color: #303133;
  }
}

.pet-type-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;

  .type-badge {
    background: #ecf5ff;
    color: #409EFF;
    padding: 6px 16px;
    border-radius: 16px;
    font-size: 14px;
    font-weight: 500;
  }

  .breed {
    font-size: 18px;
    color: #606266;
    font-weight: 500;
  }
}

.pet-basic-info {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 12px;

  .info-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    color: #606266;
  }
}

.pet-status {
  display: flex;
  gap: 30px;
  margin-bottom: 24px;

  .status-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    color: #606266;
  }
}

.pet-personality {
  margin-bottom: 24px;

  h3 {
    font-size: 18px;
    color: #303133;
    margin-bottom: 12px;
  }

  .personality-tag {
    margin-right: 8px;
    margin-bottom: 8px;
  }
}

.pet-description {
  margin-bottom: 30px;

  h3 {
    font-size: 18px;
    color: #303133;
    margin-bottom: 12px;
  }

  p {
    font-size: 15px;
    line-height: 1.8;
    color: #606266;
    margin: 0;
  }
}

.action-buttons {
  display: flex;
  gap: 16px;

  .adopt-btn {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
