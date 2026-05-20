<template>
  <div class="app-container">
    <el-header class="header">
      <div class="header-content">
        <div class="logo" @click="$router.push('/')">
          <el-icon size="32" color="#409EFF"><House /></el-icon>
          <span class="logo-text">宠物领养平台</span>
        </div>
        <nav class="nav-menu">
          <span class="nav-item" @click="$router.push('/')">首页</span>
          <span class="nav-item" @click="$router.push('/favorites')">我的收藏</span>
          <span class="nav-item" @click="$router.push('/my-applications')">我的申请</span>
        </nav>
      </div>
    </el-header>
    <el-main class="main-content">
      <router-view />
    </el-main>
    <el-footer class="footer">
      <p>© 2024 宠物领养平台 - 用爱温暖每一个生命</p>
    </el-footer>
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0;
  height: 70px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.logo-text {
  font-size: 22px;
  font-weight: bold;
  color: white;
}

.nav-menu {
  display: flex;
  gap: 30px;
}

.nav-item {
  color: white;
  font-size: 16px;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
}

.main-content {
  flex: 1;
  background: #f5f7fa;
  padding: 20px;
}

.footer {
  background: #303133;
  color: #909399;
  text-align: center;
  padding: 20px 0;
}
</style>
