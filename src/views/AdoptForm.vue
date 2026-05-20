<template>
  <div class="adopt-form-page">
    <div class="page-container">
      <div class="form-wrapper">
        <div class="back-btn" @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          <span>返回详情</span>
        </div>

        <div v-if="pet" class="pet-info-card">
          <img :src="pet.image" :alt="pet.name" class="pet-avatar" />
          <div class="pet-brief">
            <h3>申请领养：{{ pet.name }}</h3>
            <p>{{ pet.breed }} · {{ pet.age }} · {{ pet.gender }}</p>
            <el-tag v-if="hasApplied" type="warning" size="small">
              您已申请过此宠物
            </el-tag>
          </div>
        </div>

        <el-card v-if="!hasApplied" class="form-card">
          <template #header>
            <div class="form-header">
              <el-icon size="24" color="#409EFF"><Document /></el-icon>
              <h2>领养申请表</h2>
            </div>
          </template>

          <el-form
            ref="formRef"
            :model="formData"
            :rules="formRules"
            label-width="120px"
            class="adopt-form"
          >
            <el-divider content-position="left">基本信息</el-divider>

            <el-row :gutter="20">
              <el-col :xs="24" :sm="12">
                <el-form-item label="您的姓名" prop="name">
                  <el-input v-model="formData.name" placeholder="请输入您的真实姓名" />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12">
                <el-form-item label="联系电话" prop="phone">
                  <el-input v-model="formData.phone" placeholder="请输入您的手机号码" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="20">
              <el-col :xs="24" :sm="12">
                <el-form-item label="电子邮箱" prop="email">
                  <el-input v-model="formData.email" placeholder="请输入您的电子邮箱" />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12">
                <el-form-item label="居住城市" prop="city">
                  <el-input v-model="formData.city" placeholder="请输入您所在的城市" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-divider content-position="left">居住条件</el-divider>

            <el-row :gutter="20">
              <el-col :xs="24" :sm="12">
                <el-form-item label="住房类型" prop="housingType">
                  <el-select v-model="formData.housingType" placeholder="请选择您的住房类型" style="width: 100%;">
                    <el-option label="自有住房" value="own" />
                    <el-option label="租房" value="rent" />
                    <el-option label="与家人同住" value="family" />
                    <el-option label="其他" value="other" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12">
                <el-form-item label="每天陪伴时间" prop="dailyTime">
                  <el-select v-model="formData.dailyTime" placeholder="请选择每天可陪伴的时间" style="width: 100%;">
                    <el-option label="2小时以下" value="less2" />
                    <el-option label="2-4小时" value="2to4" />
                    <el-option label="4-8小时" value="4to8" />
                    <el-option label="8小时以上" value="more8" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="20">
              <el-col :xs="24" :sm="12">
                <el-form-item label="是否有养宠经验" prop="hasExperience">
                  <el-radio-group v-model="formData.hasExperience">
                    <el-radio value="yes">是</el-radio>
                    <el-radio value="no">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12">
                <el-form-item label="家中是否有其他宠物" prop="hasOtherPets">
                  <el-radio-group v-model="formData.hasOtherPets">
                    <el-radio value="yes">是</el-radio>
                    <el-radio value="no">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
            </el-row>

            <el-divider content-position="left">领养说明</el-divider>

            <el-form-item label="领养原因" prop="reason">
              <el-input
                v-model="formData.reason"
                type="textarea"
                :rows="4"
                placeholder="请简要说明您想领养这只宠物的原因（至少10个字符）"
                show-word-limit
                maxlength="500"
              />
            </el-form-item>

            <el-form-item label="对宠物的承诺" prop="commitment">
              <el-input
                v-model="formData.commitment"
                type="textarea"
                :rows="4"
                placeholder="请描述您将如何照顾这只宠物，包括饮食、医疗、运动等方面（至少20个字符）"
                show-word-limit
                maxlength="1000"
              />
            </el-form-item>

            <el-form-item label="领养协议" prop="agreement">
              <div class="agreement-check">
                <el-checkbox v-model="formData.agreement">
                  我已阅读并同意
                  <span class="agreement-link" @click.stop="showAgreementDialog">《宠物领养协议》</span>
                  ，承诺会善待领养的宠物，不遗弃、不虐待
                </el-checkbox>
              </div>
            </el-form-item>

            <el-form-item>
              <el-button
                type="primary"
                size="large"
                class="submit-btn"
                :loading="submitting"
                @click="handleSubmit"
              >
                <el-icon><Check /></el-icon>
                提交申请
              </el-button>
              <el-button size="large" @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card v-else class="already-applied-card">
          <el-result
            icon="info"
            title="您已申请过此宠物"
            sub-title="您可以在我的申请中查看申请状态"
          >
            <template #extra>
              <el-button type="primary" @click="$router.push('/my-applications')">
                查看我的申请
              </el-button>
              <el-button @click="goBack">返回详情</el-button>
            </template>
          </el-result>
        </el-card>
      </div>
    </div>

    <AdoptionAgreementDialog
      v-model="agreementDialogVisible"
      @confirm="handleAgreementConfirm"
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePetStore } from '@/store/petStore'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, Document, Check } from '@element-plus/icons-vue'
import AdoptionAgreementDialog from '@/components/AdoptionAgreementDialog.vue'

const route = useRoute()
const router = useRouter()
const petStore = usePetStore()

const formRef = ref(null)
const submitting = ref(false)
const agreementDialogVisible = ref(false)

const pet = computed(() => petStore.getPetById(route.params.id))
const hasApplied = computed(() => {
  if (pet.value) {
    return petStore.hasAppliedForPet(pet.value.id)
  }
  return false
})
const { submitApplication } = petStore

const formData = reactive({
  name: '',
  phone: '',
  email: '',
  city: '',
  housingType: '',
  hasExperience: '',
  hasOtherPets: '',
  dailyTime: '',
  reason: '',
  commitment: '',
  agreement: false
})

const validatePhone = (rule, value, callback) => {
  const phoneRegex = /^1[3-9]\d{9}$/
  if (!value) {
    callback(new Error('请输入手机号码'))
  } else if (!phoneRegex.test(value)) {
    callback(new Error('请输入正确的手机号码'))
  } else {
    callback()
  }
}

const validateEmail = (rule, value, callback) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!value) {
    callback(new Error('请输入电子邮箱'))
  } else if (!emailRegex.test(value)) {
    callback(new Error('请输入正确的电子邮箱'))
  } else {
    callback()
  }
}

const validateAgreement = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请阅读并同意领养协议'))
  } else {
    callback()
  }
}

const formRules = {
  name: [
    { required: true, message: '请输入您的姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '姓名长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  phone: [
    { validator: validatePhone, trigger: 'blur' }
  ],
  email: [
    { validator: validateEmail, trigger: 'blur' }
  ],
  city: [
    { required: true, message: '请输入您所在的城市', trigger: 'blur' }
  ],
  housingType: [
    { required: true, message: '请选择您的住房类型', trigger: 'change' }
  ],
  hasExperience: [
    { required: true, message: '请选择是否有养宠经验', trigger: 'change' }
  ],
  hasOtherPets: [
    { required: true, message: '请选择家中是否有其他宠物', trigger: 'change' }
  ],
  dailyTime: [
    { required: true, message: '请选择每天可陪伴的时间', trigger: 'change' }
  ],
  reason: [
    { required: true, message: '请输入领养原因', trigger: 'blur' },
    { min: 10, message: '领养原因至少10个字符', trigger: 'blur' }
  ],
  commitment: [
    { required: true, message: '请输入对宠物的承诺', trigger: 'blur' },
    { min: 20, message: '承诺内容至少20个字符', trigger: 'blur' }
  ],
  agreement: [
    { validator: validateAgreement, trigger: 'change' }
  ]
}

function goBack() {
  if (pet.value) {
    router.push(`/pet/${pet.value.id}`)
  } else {
    router.push('/')
  }
}

function showAgreementDialog() {
  agreementDialogVisible.value = true
}

function handleAgreementConfirm() {
  formData.agreement = true
}

async function handleSubmit() {
  if (!formRef.value || !pet.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        await ElMessageBox.confirm(
          `确认提交对【${pet.value.name}】的领养申请吗？提交后可在"我的申请"中查看状态。`,
          '提交确认',
          {
            confirmButtonText: '确认提交',
            cancelButtonText: '取消',
            type: 'info'
          }
        )
        
        submitting.value = true
        
        const applicationData = {
          petId: pet.value.id,
          ...formData
        }
        
        submitApplication(applicationData)
        
        ElMessage.success('领养申请提交成功！我们会尽快与您联系，您可以在"我的申请"中查看状态。')
        
        setTimeout(() => {
          router.push('/my-applications')
        }, 1500)
      } catch {
      } finally {
        submitting.value = false
      }
    } else {
      ElMessage.error('请完善表单信息，所有必填项都需要填写')
    }
  })
}

function resetForm() {
  formRef.value?.resetFields()
}
</script>

<style lang="scss" scoped>
.adopt-form-page {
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

.pet-info-card {
  display: flex;
  align-items: center;
  gap: 20px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  .pet-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #409EFF;
  }

  .pet-brief {
    h3 {
      font-size: 20px;
      margin: 0 0 6px 0;
      color: #303133;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    p {
      margin: 0 0 6px 0;
      color: #909399;
      font-size: 14px;
    }
  }
}

.form-card {
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  :deep(.el-card__header) {
    padding: 20px 24px;
    border-bottom: 1px solid #ebeef5;
  }
}

.form-header {
  display: flex;
  align-items: center;
  gap: 10px;

  h2 {
    margin: 0;
    font-size: 20px;
    color: #303133;
  }
}

.adopt-form {
  padding: 10px 0;
  max-width: 800px;
  margin: 0 auto;
}

.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  padding: 12px 40px;

  &:hover {
    opacity: 0.9;
  }
}

:deep(.el-form-item__label) {
  font-weight: 500;
  color: #606266;
}

:deep(.el-divider__text) {
  font-weight: 600;
  color: #303133;
}

.agreement-check {
  .agreement-link {
    color: #409EFF;
    cursor: pointer;
    text-decoration: underline;

    &:hover {
      color: #66b1ff;
    }
  }
}

.already-applied-card {
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}
</style>
