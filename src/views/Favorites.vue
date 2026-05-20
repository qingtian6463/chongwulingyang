<template>
  <div class="favorites-page">
    <div class="page-container">
      <div class="page-header">
        <h1>我的收藏</h1>
        <p>共收藏 {{ favoritePets.length }} 只宠物</p>
      </div>

      <div v-if="favoritePets.length > 0" class="pet-list">
        <el-row :gutter="20">
          <el-col
            v-for="pet in favoritePets"
            :key="pet.id"
            :xs="24"
            :sm="12"
            :md="8"
            :lg="6"
          >
            <router-link :to="{ name: 'PetDetail', params: { id: pet.id } }" class="pet-card-link">
              <div class="pet-card-wrapper card-hover">
                <el-card class="pet-card">
                  <div class="card-image-wrapper">
                    <img :src="pet.image" :alt="pet.name" class="card-image" />
                    <div class="favorite-btn" @click.stop.prevent="handleFavorite(pet.id)">
                      <el-icon :size="20" color="#F56C6C">
                        <Star fill="#F56C6C" />
                      </el-icon>
                    </div>
                    <div class="pet-type-tag">
                      {{ pet.type === 'cat' ? '🐱 猫咪' : '🐶 狗狗' }}
                    </div>
                  </div>
                  <div class="card-content">
                    <div class="pet-header">
                      <h3 class="pet-name">{{ pet.name }}</h3>
                      <el-tag :type="pet.gender === '公' ? 'primary' : 'danger'" size="small">
                        {{ pet.gender }}
                      </el-tag>
                    </div>
                    <p class="pet-breed">{{ pet.breed }} · {{ pet.age }}</p>
                    <div class="pet-location">
                      <el-icon size="14"><Location /></el-icon>
                      <span>{{ pet.location }}</span>
                    </div>
                  </div>
                </el-card>
              </div>
            </router-link>
          </el-col>
        </el-row>
      </div>

      <el-empty
        v-else
        description="还没有收藏的宠物"
        image-size="100"
      >
        <template #description>
        还没有收藏的宠物
        </template>
        <el-button type="primary" @click="$router.push('/')">
          去发现可爱的宠物
        </el-button>
      </el-empty>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { usePetStore } from '@/store/petStore'
import { Star, Location } from '@element-plus/icons-vue'

const router = useRouter()
const petStore = usePetStore()

const { favoritePets, toggleFavorite } = petStore

function handleFavorite(id) {
  toggleFavorite(id)
}
</script>

<style lang="scss" scoped>
.favorites-page {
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

.pet-list {
  :deep(.el-col) {
    margin-bottom: 20px;
  }
}

.pet-card-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.pet-card-wrapper {
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  display: block;
}

.pet-card {
  border-radius: 12px;
  overflow: hidden;
  border: none;
  height: 100%;

  :deep(.el-card__body) {
    padding: 0;
  }
}

.card-image-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.pet-card-wrapper:hover .card-image {
  transform: scale(1.05);
}

.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 2;

  &:hover {
    transform: scale(1.1);
  }
}

.pet-type-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(255, 255, 255, 0.95);
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.card-content {
  padding: 16px;
}

.pet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.pet-name {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.pet-breed {
  color: #909399;
  font-size: 14px;
  margin-bottom: 10px;
}

.pet-location {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #606266;
  font-size: 13px;
}
</style>
