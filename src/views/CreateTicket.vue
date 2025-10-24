<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">Create New Ticket</h1>

    <form @submit.prevent="handleSubmit" class="bg-white p-8 rounded-lg shadow">
      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2">Subject *</label>
        <input
          v-model="form.subject"
          type="text"
          required
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Brief description of your issue"
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2"
          >Description *</label
        >
        <textarea
          v-model="form.description"
          required
          rows="6"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Provide detailed information about your issue"
        ></textarea>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label class="block text-gray-700 font-medium mb-2">Category *</label>
          <select
            v-model="form.category"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select category</option>
            <option value="Technical">Technical</option>
            <option value="Billing">Billing</option>
            <option value="General">General</option>
            <option value="Feature Request">Feature Request</option>
          </select>
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-2">Priority *</label>
          <select
            v-model="form.priority"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-2">Status *</label>
          <select
            v-model="form.status"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      <div class="mb-6">
        <label class="block text-gray-700 font-medium mb-2"
          >Attachment (Optional)</label
        >
        <input
          @change="handleFileChange"
          type="file"
          accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p class="text-sm text-gray-500 mt-1">
          Max file size: 10MB. Allowed: jpg, png, pdf, doc, docx
        </p>
      </div>

      <div v-if="error" class="mb-4 p-3 bg-red-100 text-red-700 rounded">
        {{ error }}
      </div>

      <div v-if="success" class="mb-4 p-3 bg-green-100 text-green-700 rounded">
        {{ success }}
      </div>

      <div class="flex gap-4">
        <button
          type="submit"
          :disabled="loading"
          class="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {{ loading ? "Creating..." : "Create Ticket" }}
        </button>
        <button
          type="button"
          @click="router.push('/tickets')"
          class="px-6 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../axios";

const router = useRouter();

const form = ref({
  subject: "",
  description: "",
  category: "",
  priority: "",
  status: "",
  attachment: null,
});

const loading = ref(false);
const error = ref("");
const success = ref("");

const handleFileChange = (event) => {
  form.value.attachment = event.target.files[0];
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = "";
  success.value = "";

  try {
    const formData = new FormData();
    formData.append("subject", form.value.subject);
    formData.append("description", form.value.description);
    formData.append("category", form.value.category);
    formData.append("priority", form.value.priority);
    formData.append("status", form.value.status);

    if (form.value.attachment) {
      formData.append("attachment", form.value.attachment);
    }

    console.log(formData);
    alert(123);

    const response = await api.post("/tickets", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    success.value = "Ticket created successfully!";
    setTimeout(() => {
      router.push(`/tickets/${response.data.ticket.id}`);
    }, 1000);
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to create ticket";
  } finally {
    loading.value = false;
  }
};
</script>
