<template>
  <div class="student-list">
    <h2>Student List</h2>

    <table class="table" v-if="students.length">
      <thead>
        <tr>
          <th>Sr/No</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(student, index) in students" :key="student._id">
          <td>{{ index + 1 }}</td>
          <td>{{ student.name }}</td>
          <td>{{ student.email }}</td>
          <td>{{ student.phone }}</td>
          <td>
            <span :class="student.enabled ? 'badge-success' : 'badge-danger'">
                {{ student.enabled ? 'Enabled' : 'Disabled' }}
            </span>
          </td>
          <td>
            <button @click="editStudent(student._id)" class="btn btn-primary">Edit</button>
             <button
                @click="toggleStudent(student)"
                :class="student.enabled ? 'btn btn-danger' : 'btn btn-success'"
            >
                {{ student.enabled ? 'Disable' : 'Enable' }}
            </button>

          </td>
        </tr>
      </tbody>
    </table>

    <p v-else>No students found.</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const apiUrl = import.meta.env.VITE_API_URL
const router = useRouter()

interface Student {
  _id: string
  name: string
  email: string
  phone?: string
  enabled: boolean
}

const students = ref<Student[]>([])

function editStudent(studentId: string) {
  router.push(`/students/edit/${studentId}`)
}

async function fetchStudents() {
  try {
    const response = await fetch(`${apiUrl}/students`)
    const data = await response.json()

    students.value = Array.isArray(data) ? data : data.students || []
  } catch (error) {
    console.error('Error fetching students:', error)
  }
}

async function toggleStudent(student: Student) {
  try {
    const response = await fetch(`${apiUrl}/students/${student._id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        enabled: !student.enabled
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update status')
    }

    student.enabled = data.student.enabled
  } catch (error) {
    console.error('Error updating status:', error)
  }
}

defineExpose({
  fetchStudents
})

onMounted(() => {
  fetchStudents()
})
</script>

<style scoped>
.student-list {
  padding: 20px;
}
.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}
.table th,
.table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}
.table th {
  background-color: #f5f5f5;
  color: #000;
}
.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-success {
  background-color: #198754;
  color: white;
  margin-left: 8px;
}

.btn-danger {
  background-color: #dc3545;
  color: white;
  margin-left: 8px;
}

.badge-success,
.badge-danger {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.badge-success {
  background-color: #d1e7dd;
  color: #0f5132;
}

.badge-danger {
  background-color: #f8d7da;
  color: #842029;
}
</style>
