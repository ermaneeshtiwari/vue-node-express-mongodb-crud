import { ref } from 'vue'
import { defineStore } from 'pinia'

const apiUrl = import.meta.env.VITE_API_URL

interface Student {
  _id?: string
  name: string
  email: string
  phone?: string
  password?: string
}

export const useStudentStore = defineStore('student', () => {
  const selectedStudent = ref<Student | null>(null)
  const isLoadingStudent = ref(false)

  async function loadStudent(studentId: string) {
    isLoadingStudent.value = true

    try {
      const response = await fetch(`${apiUrl}/students/${studentId}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load student')
      }

      selectedStudent.value = {
        ...data.student,
        password: ''
      }
    } catch (error) {
      console.error('Error loading student:', error)
      throw error
    } finally {
      isLoadingStudent.value = false
    }
  }

  function clearSelectedStudent() {
    selectedStudent.value = null
  }

  return {
    selectedStudent,
    isLoadingStudent,
    loadStudent,
    clearSelectedStudent
  }
})
