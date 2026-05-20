import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePetStore = defineStore('pet', () => {
  const pets = ref([
    {
      id: 1,
      name: '小橘',
      type: 'cat',
      breed: '橘猫',
      age: '1岁',
      gender: '公',
      color: '橘色',
      weight: '4kg',
      vaccinated: true,
      neutered: true,
      description: '小橘是一只非常亲人的橘猫，喜欢撒娇和玩逗猫棒。他已经完成了所有疫苗接种和绝育手术，非常健康。',
      personality: ['亲人', '活泼', '爱吃'],
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop',
      location: '北京市朝阳区',
      status: 'available'
    },
    {
      id: 2,
      name: '豆豆',
      type: 'dog',
      breed: '金毛犬',
      age: '2岁',
      gender: '公',
      color: '金色',
      weight: '25kg',
      vaccinated: true,
      neutered: true,
      description: '豆豆是一只温顺的金毛，非常喜欢和人互动，特别适合有小孩的家庭。他已经学会了基本的服从训练。',
      personality: ['温顺', '忠诚', '爱玩'],
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      location: '上海市浦东新区',
      status: 'available'
    },
    {
      id: 3,
      name: '雪球',
      type: 'cat',
      breed: '布偶猫',
      age: '8个月',
      gender: '母',
      color: '白色',
      weight: '3kg',
      vaccinated: true,
      neutered: false,
      description: '雪球是一只漂亮的布偶猫，蓝眼睛像宝石一样。她性格安静，喜欢被人抱抱。',
      personality: ['安静', '粘人', '优雅'],
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
      location: '广州市天河区',
      status: 'available'
    },
    {
      id: 4,
      name: '旺财',
      type: 'dog',
      breed: '柯基',
      age: '1岁半',
      gender: '公',
      color: '三色',
      weight: '12kg',
      vaccinated: true,
      neutered: true,
      description: '旺财是一只可爱的小短腿柯基，性格开朗，走起路来屁股一扭一扭的特别可爱。',
      personality: ['开朗', '聪明', '贪吃'],
      image: 'https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=400&h=300&fit=crop',
      location: '深圳市南山区',
      status: 'available'
    },
    {
      id: 5,
      name: '咪咪',
      type: 'cat',
      breed: '英国短毛猫',
      age: '3岁',
      gender: '母',
      color: '蓝灰色',
      weight: '3.5kg',
      vaccinated: true,
      neutered: true,
      description: '咪咪是一只圆脸的英短蓝猫，性格独立但也会在你身边安静地陪着你。非常适合上班族。',
      personality: ['独立', '安静', '温柔'],
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=300&fit=crop',
      location: '杭州市西湖区',
      status: 'available'
    },
    {
      id: 6,
      name: '大黄',
      type: 'dog',
      breed: '中华田园犬',
      age: '4岁',
      gender: '公',
      color: '黄色',
      weight: '18kg',
      vaccinated: true,
      neutered: true,
      description: '大黄是一只非常聪明的中华田园犬，曾经是流浪狗，被救助后非常珍惜人类的关爱。',
      personality: ['忠诚', '警觉', '懂事'],
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      location: '成都市武侯区',
      status: 'available'
    },
    {
      id: 7,
      name: '小蓝',
      type: 'cat',
      breed: '俄罗斯蓝猫',
      age: '2岁',
      gender: '公',
      color: '蓝灰色',
      weight: '4.5kg',
      vaccinated: true,
      neutered: true,
      description: '小蓝是一只优雅的俄罗斯蓝猫，毛发银亮，性格温和，喜欢安静的环境。',
      personality: ['温和', '优雅', '敏感'],
      image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=300&fit=crop',
      location: '南京市鼓楼区',
      status: 'available'
    },
    {
      id: 8,
      name: '皮皮',
      type: 'dog',
      breed: '哈士奇',
      age: '1岁',
      gender: '母',
      color: '黑白',
      weight: '20kg',
      vaccinated: true,
      neutered: false,
      description: '皮皮是一只精力充沛的哈士奇，有着蓝色的眼睛，非常活泼，需要大量的运动。',
      personality: ['活泼', '调皮', '聪明'],
      image: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400&h=300&fit=crop',
      location: '武汉市洪山区',
      status: 'available'
    }
  ])

  const categories = ref([
    { value: 'all', label: '全部', icon: 'Grid' },
    { value: 'cat', label: '猫咪', icon: 'Sunny' },
    { value: 'dog', label: '狗狗', icon: 'Cpu' }
  ])

  const favorites = ref(JSON.parse(localStorage.getItem('petFavorites') || '[]'))
  const adoptionApplications = ref(JSON.parse(localStorage.getItem('adoptionApplications') || '[]'))

  const currentCategory = ref('all')
  const searchKeyword = ref('')

  const filteredPets = computed(() => {
    let result = pets.value
    if (currentCategory.value !== 'all') {
      result = result.filter(pet => pet.type === currentCategory.value)
    }
    if (searchKeyword.value) {
      const keyword = searchKeyword.value.toLowerCase()
      result = result.filter(pet => 
        pet.name.toLowerCase().includes(keyword) ||
        pet.breed.toLowerCase().includes(keyword) ||
        pet.description.toLowerCase().includes(keyword)
      )
    }
    return result
  })

  const favoritePets = computed(() => {
    return pets.value.filter(pet => favorites.value.includes(pet.id))
  })

  const applicationList = computed(() => {
    return adoptionApplications.value.map(app => ({
      ...app,
      pet: pets.value.find(p => p.id === app.petId)
    })).filter(app => app.pet)
  })

  function setCategory(category) {
    currentCategory.value = category
  }

  function setSearchKeyword(keyword) {
    searchKeyword.value = keyword
  }

  function getPetById(id) {
    return pets.value.find(pet => pet.id === parseInt(id))
  }

  function toggleFavorite(petId) {
    const index = favorites.value.indexOf(petId)
    if (index > -1) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(petId)
    }
    localStorage.setItem('petFavorites', JSON.stringify(favorites.value))
  }

  function isFavorite(petId) {
    return favorites.value.includes(petId)
  }

  function submitApplication(applicationData) {
    const newApplication = {
      id: Date.now(),
      petId: applicationData.petId,
      applicantInfo: {
        name: applicationData.name,
        phone: applicationData.phone,
        email: applicationData.email,
        city: applicationData.city,
        housingType: applicationData.housingType,
        hasExperience: applicationData.hasExperience,
        hasOtherPets: applicationData.hasOtherPets,
        dailyTime: applicationData.dailyTime,
        reason: applicationData.reason,
        commitment: applicationData.commitment
      },
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    adoptionApplications.value.unshift(newApplication)
    localStorage.setItem('adoptionApplications', JSON.stringify(adoptionApplications.value))
    return newApplication
  }

  function getApplicationById(id) {
    return adoptionApplications.value.find(app => app.id === parseInt(id))
  }

  function hasAppliedForPet(petId) {
    return adoptionApplications.value.some(app => app.petId === parseInt(petId))
  }

  function cancelApplication(applicationId) {
    const index = adoptionApplications.value.findIndex(app => app.id === applicationId)
    if (index > -1) {
      adoptionApplications.value.splice(index, 1)
      localStorage.setItem('adoptionApplications', JSON.stringify(adoptionApplications.value))
      return true
    }
    return false
  }

  function updateApplicationStatus(applicationId, status) {
    const app = adoptionApplications.value.find(app => app.id === applicationId)
    if (app) {
      app.status = status
      app.updatedAt = new Date().toISOString()
      localStorage.setItem('adoptionApplications', JSON.stringify(adoptionApplications.value))
      return true
    }
    return false
  }

  return {
    pets,
    categories,
    favorites,
    adoptionApplications,
    currentCategory,
    searchKeyword,
    filteredPets,
    favoritePets,
    applicationList,
    setCategory,
    setSearchKeyword,
    getPetById,
    toggleFavorite,
    isFavorite,
    submitApplication,
    getApplicationById,
    hasAppliedForPet,
    cancelApplication,
    updateApplicationStatus
  }
})
