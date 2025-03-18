<script setup lang="ts">
import { ref, nextTick } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const username = ref("");
const password = ref("");
const message = ref("");

const login = async () => {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: username.value, password: password.value }),
  });

  const data = await res.json();

  if (data.success) {
    document.cookie = "auth=true; path=/"; // Simpan auth ke cookie

    await nextTick(); // Tunggu hingga perubahan state selesai
    router.push("/comment"); // Redirect ke halaman komentar
  } else {
    message.value = data.message;
  }
};
</script>

<template>
  <div class="container">
    <h2>Login</h2>
    <input v-model="username" placeholder="Username" />
    <input v-model="password" placeholder="Password" type="password" />
    <button @click="login">Login</button>
    <p style="color: red">{{ message }}</p>
  </div>
</template>

<style scoped>
.container {
  width: 300px;
  margin: 100px auto;
  padding: 20px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
}

h2 {
  margin-bottom: 20px;
  color: #333;
}

input {
  width: 80%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}

button {
  width: 100%;
  padding: 10px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #0056b3;
}

p {
  margin-top: 10px;
  font-size: 14px;
}
</style>