import { createRouter, createWebHistory } from 'vue-router'
import AddStudent from '../components/student/AddStudent.vue'
import StudentList from '../components/student/StudentList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/students'
    },
    {
      path: '/students',
      name: 'students',
      component: StudentList
    },
    {
      path: '/students/add',
      name: 'student-add',
      component: AddStudent
    },
    {
      path: '/students/edit/:id',
      name: 'student-edit',
      component: AddStudent
    }
  ]
})

export default router
