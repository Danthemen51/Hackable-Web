<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const comment = ref("");
const message = ref("");
const comments = ref([]);

const getCookie = (name: string) => {
  const cookies = document.cookie.split("; ");
  const found = cookies.find((row) => row.startsWith(name + "="));
  return found ? found.split("=")[1] : null;
};

onMounted(() => {
  if (getCookie("auth") !== "true") {
    router.push("/"); // Kembali ke login jika tidak ada auth
  }
});

const sendComment = async () => {
  await fetch("/api/comment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comment: comment.value }),
  });

  message.value = "Komentar terkirim!";
  fetchComments();
};

const fetchComments = async () => {
  const res = await fetch("/api/comments");
  comments.value = await res.json();
};

const logout = () => {
  document.cookie = "auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  router.push("/");
};

onMounted(fetchComments);
</script>

<template>
  <div class="container">
    <h2>Beri Komentar</h2>
    <textarea v-model="comment" placeholder="Tulis komentar..."></textarea>
    <button @click="sendComment">Kirim</button>
    <p style="color: green">{{ message }}</p>
    <h3>Komentar:</h3>
    <ul>
      <li v-for="c in comments" :key="c.id" v-html="c.comment"></li>
    </ul>
    <button @click="logout">Logout</button>
  </div>
</template>

<style scoped>
.container {
  width: 400px;
  margin: 50px auto;
  padding: 20px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
}

h2, h3 {
  color: #333;
}

textarea {
  width: 80%;
  height: 100px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
  resize: none;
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
  margin-top: 10px;
}

button:hover {
  background: #0056b3;
}

ul {
  list-style: none;
  padding: 0;
  margin-top: 10px;
  text-align: left;
}

li {
  background: #f8f9fa;
  padding: 10px;
  margin-bottom: 5px;
  border-radius: 5px;
  word-wrap: break-word;
}
</style>