<template>
  <div class="container mt-5">
    <h2 class="text-center mb-4" style="font-family: 'battambang', system-ui;">
      🎓 Student List
    </h2>

    <!-- ✅ Card Grid -->
    <div class="row g-4">
      <div
        class="col-md-4 col-sm-6"
        v-for="student in students"
        :key="student.id"
      >
        <div class="card shadow-sm border-0 rounded-4 h-100 hover-card">
          <div class="card-body text-center">
            <div class="student-icon mb-3">
              <img
                :src="student.image || defaultImage"
                alt="student"
                class="img-fluid rounded-circle student-photo"
              />
            </div>

            <h5 class="card-title fw-bold mb-2">{{ student.name }}</h5>
            <p class="card-text mb-1 text-muted">
              <strong>ID:</strong> {{ student.id }}
            </p>
            <p class="card-text mb-1">
              <i class="bi bi-envelope text-secondary me-1"></i>{{ student.email }}
            </p>
            <p class="card-text">
              <i class="bi bi-bookmark-star text-warning me-1"></i>
              <strong>Grade:</strong> {{ student.grade }}
            </p>

            <!-- ✅ Buttons -->
            <div class="d-flex justify-content-center gap-2 mt-2">
              <router-link
                :to="`/students/${student.id}`"
                class="btn btn-outline-primary btn-sm"
              >
                View
              </router-link>
              <button
                class="btn btn-outline-danger btn-sm"
                @click="deleteStudent(student.id)"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ✅ No data -->
      <div v-if="students.length === 0" class="text-center py-5">
        <p class="text-muted fs-5">No students found.</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { ref, onMounted } from "vue";

export default {
  name: "StudentView",
  setup() {
    const students = ref([]);
    const apiUrl = "http://localhost:3000/api/students";
    const defaultImage =
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3SbJExX120wCcmnh3_LJHw99hc9h8R6tykA&s";

    const fetchStudents = async () => {
      try {
        const response = await axios.get(apiUrl);
        if (response.data.success) {
          students.value = response.data.data;
        } else {
          students.value = [];
        }
      } catch (error) {
        console.error("Error fetching students:", error);
        students.value = [];
      }
    };

    const deleteStudent = async (id) => {
      if (!confirm("Are you sure you want to delete this student?")) return;

      try {
        const response = await axios.delete(`${apiUrl}/${id}`);
        if (response.data.success) {
          students.value = students.value.filter((s) => s.id !== id);
          alert("✅ Student deleted successfully!");
        } else {
          alert("❌ Failed to delete student.");
        }
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("❌ Error occurred while deleting student.");
      }
    };

    onMounted(fetchStudents);
    return { students, fetchStudents, defaultImage, deleteStudent };
  },
};
</script>

<style scoped>
.hover-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.hover-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.student-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 10px;
}

.student-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 3px solid #f0f0f0;
  border-radius: 50%;
}

.card {
  font-family: "battambang", system-ui;
}
</style>
