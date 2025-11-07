<template>
  <div class="container mt-5" v-if="student">
    <div
      class="card shadow-lg border-0 rounded-4 p-4 mx-auto edit-card"
      style="max-width: 500px;"
    >
      <h3 class="fw-bold mb-4 text-start">
        Edit Student
      </h3>

      <form @submit.prevent="updateStudent">
        <!-- Name -->
        <div class="mb-3">
          <label class="form-label text-start d-block">Name</label>
          <input
            v-model="student.name"
            type="text"
            class="form-control form-control-lg shadow-sm"
            placeholder="Enter student name"
            required
          />
        </div>

        <!-- Email -->
        <div class="mb-3">
          <label class="form-label text-start d-block">Email</label>
          <input
            v-model="student.email"
            type="email"
            class="form-control form-control-lg shadow-sm"
            placeholder="Enter student email"
            required
          />
        </div>

        <!-- Grade -->
        <div class="mb-3">
          <label class="form-label text-start d-block">Grade</label>
          <input
            v-model="student.grade"
            type="text"
            class="form-control form-control-lg shadow-sm"
            placeholder="Enter student grade"
            required
          />
        </div>

        <!-- Buttons -->
        <div class="d-flex justify-content-between mt-4">
          <router-link to="/" class="btn btn-outline-secondary btn-lg">
            Back
          </router-link>
          <button type="submit" class="btn btn-success btn-lg">
            Update
          </button>
        </div>
      </form>
    </div>
  </div>

  <div v-else class="text-center mt-5">
    <p class="text-muted fs-5">Loading student details...</p>
  </div>
</template>

<script>
import axios from "axios";
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

export default {
  name: "EditStudent",
  setup() {
    const route = useRoute();
    const router = useRouter();
    const student = ref(null);
    const apiUrl = `http://localhost:3000/api/students/${route.params.id}`;

    // Fetch student data by ID
    const fetchStudent = async () => {
      try {
        const response = await axios.get(apiUrl);
        if (response.data.success) {
          student.value = response.data.data;
        }
      } catch (error) {
        console.error("Error loading student:", error);
      }
    };

    // Update student and redirect to home
    const updateStudent = async () => {
      try {
        const response = await axios.put(apiUrl, student.value);
        if (response.data.success) {
          alert("✅ Student updated successfully!");
          router.push("/"); // Redirect to home page
        }
      } catch (error) {
        console.error("Error updating student:", error);
        alert("❌ Failed to update student.");
      }
    };

    onMounted(fetchStudent);

    return { student, updateStudent };
  },
};
</script>

<style scoped>
.edit-card {
  font-family: "battambang", system-ui;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.edit-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
}

.form-control {
  border-radius: 10px;
  transition: box-shadow 0.2s ease;
}

.form-control:focus {
  box-shadow: 0 0 8px rgba(0, 123, 255, 0.25);
  border-color: #0d6efd;
}

.btn-lg {
  padding: 0.6rem 1.2rem;
  font-size: 0.95rem;
}
</style>
