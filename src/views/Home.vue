<template>
  <div class="home-page">
    <div class="page-container">
      <div class="banner">
        <h1>用爱温暖每一个生命</h1>
        <p>给流浪的毛孩子一个温暖的家</p>
      </div>

      <div class="search-section">
        <el-input
          v-model="searchText"
          placeholder="搜索宠物名称、品种..."
          class="search-input"
          clearable
          @input="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>

      <div class="category-section">
        <el-button
          v-for="cat in categories"
          :key="cat.value"
          :type="currentCategory === cat.value ? 'primary' : 'default'"
          class="category-btn"
          @click="handleCategoryChange(cat.value)"
        >
          <el-icon style="margin-right: 5px;">
            <component :is="cat.icon" />
          </el-icon>
          {{ cat.label }}
        </el-button>
      </div>

      <div class="pet-list">
        <el-row :gutter="20">
          <el-col
            v-for="pet in filteredPets"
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
                      <el-icon :size="20" :color="isFavorite(pet.id) ? '#F56C6C' : '#fff'">
                        <Star :fill="isFavorite(pet.id) ? '#F56C6C' : 'none'" />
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
                    <div class="pet-tags">
                      <el-tag
                        v-for="(tag, index) in pet.personality.slice(0, 3)"
                        :key="index"
                        size="small"
                        type="info"
                        effect="plain"
                        class="personality-tag"
                      >
                        {{ tag }}
                      </el-tag>
                    </div>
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

        <el-empty v-if="filteredPets.length === 0" description="没有找到符合条件的宠物" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePetStore } from '@/store/petStore'
import { Search, Star, Location, Grid, Sunny, Cpu } from '@element-plus/icons-vue'

const router = useRouter()
const petStore = usePetStore()

const searchText = ref('')
const { categories, currentCategory, filteredPets, setCategory, setSearchKeyword, toggleFavorite, isFavorite } = petStore

function handleSearch() {
  setSearchKeyword(searchText.value)
}

function handleCategoryChange(category) {
  setCategory(category)
}

function handleFavorite(id) {
  toggleFavorite(id)
}
</script>

<style lang="scss" scoped>
.home-page {
  padding-bottom: 40px;
}

.banner {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 16px;
  padding: 60px 40px;
  text-align: center;
  color: white;
  margin-bottom: 30px;

  h1 {
    font-size: 36px;
    margin-bottom: 10px;
  }

  p {
    font-size: 18px;
    opacity: 0.9;
  }
}

.search-section {
  margin-bottom: 24px;

  :deep(.search-input) {
    max-width: 500px;
    margin: 0 auto;
    display: block;

    .el-input__wrapper {
      border-radius: 24px;
      padding: 8px 20px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }
  }
}

.category-section {
  margin-bottom: 30px;
  text-align: center;

  .category-btn {
    margin: 0 8px;
    border-radius: 20px;
    padding: 10px 24px;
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
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 2;

  &:hover {
    background: rgba(0, 0, 0, 0.5);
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

.pet-tags {
  margin-bottom: 12px;
  min-height: 24px;

  .personality-tag {
    margin-right: 4px;
    margin-bottom: 4px;
  }
}

.pet-location {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #606266;
  font-size: 13px;
}
</style>
