<template>
  <div class="add-student-container">
    <p v-if="loading" class="status-text">Loading student details...</p>

    <form @submit.prevent="handleSubmit" class="registration-form">
      <h2>{{ isEditMode ? 'Edit Student' : 'Student Registration' }}</h2>

      <div class="form-group">
        <label for="name">Name:</label>
        <input v-model="form.name" type="text" id="name" required />
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input v-model="form.email" type="email" id="email" required />
      </div>

      <div class="form-group">
        <label for="phone">Phone:</label>
        <input v-model="form.phone" type="tel" id="phone" />
      </div>

      <div class="form-group" v-if="!isEditMode">
        <label for="password">Password:</label>
        <input v-model="form.password" type="password" id="password" required />
      </div>

      <button type="submit" class="btn-submit" :disabled="loading">
        {{ isEditMode ? 'Update Student' : 'Register' }}
      </button>

      <button
        v-if="isEditMode"
        type="button"
        class="btn-cancel"
        :disabled="loading"
        @click="cancelEdit"
      >
        Cancel
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useStudentStore } from '../../stores/student'

const apiUrl = import.meta.env.VITE_API_URL
const route = useRoute()
const router = useRouter()
const studentStore = useStudentStore()
const { selectedStudent, isLoadingStudent } = storeToRefs(studentStore)
const { clearSelectedStudent, loadStudent } = studentStore

interface Student {
  _id?: string
  name: string
  email: string
  phone?: string
  password?: string
}

const form = reactive<Student>({
  _id: '',
  name: '',
  email: '',
  phone: '',
  password: ''
})

const editStudentId = computed(() => String(route.params.id || ''))
const isEditMode = computed(() => Boolean(editStudentId.value))
const loading = computed(() => isLoadingStudent.value)

watch(
  () => selectedStudent.value,
  (student) => {
    if (student) {
      form._id = student._id || ''
      form.name = student.name || ''
      form.email = student.email || ''
      form.phone = student.phone || ''
      form.password = ''
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

watch(
  () => editStudentId.value,
  async (studentId) => {
    if (!studentId) {
      clearSelectedStudent()
      resetForm()
      return
    }

    try {
      await loadStudent(studentId)
    } catch (error) {
      alert('Student not found')
      router.push('/students')
    }
  },
  { immediate: true }
)

async function handleSubmit() {
  if (loading.value) {
    return
  }

  try {
    const url = isEditMode.value
      ? `${apiUrl}/students/${form._id}`
      : `${apiUrl}/students`

    const method = isEditMode.value ? 'PUT' : 'POST'

    const payload = isEditMode.value
      ? {
          name: form.name,
          email: form.email,
          phone: form.phone
        }
      : {
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password
        }

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const result = await response.json()

    if (!response.ok) {
      alert(result.message || 'Request failed')
      return
    }

    alert(isEditMode.value ? 'Student updated successfully' : 'Student created successfully')
    clearSelectedStudent()
    resetForm()
    router.push('/students')
  } catch (error) {
    console.error('Error:', error)
    alert('Something went wrong')
  }
}

function cancelEdit() {
  clearSelectedStudent()
  resetForm()
  router.push('/students')
}

function resetForm() {
  form._id = ''
  form.name = ''
  form.email = ''
  form.phone = ''
  form.password = ''
}
</script>

<style scoped>
.add-student-container {
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
}

.status-text {
  margin-bottom: 12px;
  color: #6c757d;
  text-align: center;
}
.registration-form {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
}
.form-group {
  margin-bottom: 15px;
}
label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}
.btn-submit,
.btn-cancel {
  width: 100%;
  padding: 10px;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  margin-top: 10px;
}
.btn-submit {
  background-color: #007bff;
}
.btn-cancel {
  background-color: #6c757d;
}

button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
</style>
