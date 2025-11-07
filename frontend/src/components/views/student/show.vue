<template>
  <div class="container mt-5" v-if="student">
    <div
      class="card shadow-lg border-0 rounded-4 p-4 mx-auto"
      style="max-width: 500px;"
    >
      <h3 class="fw-bold mb-4 text-center" style="font-family: 'battambang', system-ui;">
        Edit Student
      </h3>

      <form @submit.prevent="updateStudent">
        <div class="mb-3">
          <label class="form-label text-start d-block">Name</label>
          <input v-model="student.name" type="text" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label text-start d-block">Email</label>
          <input v-model="student.email" type="email" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label text-start d-block">Grade</label>
          <input v-model="student.grade" type="text" class="form-control" required />
        </div>

        <div class="d-flex justify-content-center mt-4">
          <router-link to="/" class="btn btn-outline-secondary btn-sm me-2">Back</router-link>
          <button type="submit" class="btn btn-success btn-sm">Update</button>
        </div>
      </form>
    </div>
  </div>

  <div v-else class="text-center mt-5">
    <p>Loading student details...</p>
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

    const updateStudent = async () => {
      try {
        const response = await axios.put(apiUrl, student.value);
        if (response.data.success) {
          alert("✅ Student updated successfully!");
          router.push("/"); // Redirect to home page after update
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
.card {
  font-family: "battambang", system-ui;
}
</style>
