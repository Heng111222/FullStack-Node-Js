import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Home from './components/views/student/index.vue'
import About from './components/views/about/about.vue'
import Contact from './components/views/contact/contact.vue'
import Service from './components/views/service/service.vue'
import Show from './components/views/student/show.vue'
import Edit from './components/views/student/edit.vue'

const routes = [
  { path: '/', component: Home, name: 'Home' },
  { path: '/about', component: About, name: 'About' },
  { path: '/contact', component: Contact, name: 'Contact' },
  { path: '/service', component: Service, name: 'Service' },
  { path: '/students/:id', component: Show, name: 'Show' },
  { path: '/students/:id/edit', component: Edit, name: 'Edit' }
]

const router = createRouter({
  history: createWebHistory(),
  routes: routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
