<template>
  <div class="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300">
    <div v-if="!showForm" class="text-center">
      <button
        @click="showForm = true"
        class="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
      >
        <svg
          class="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          ></path>
        </svg>
        Add New Task
      </button>
    </div>

    <div v-else class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Task Name</label
        >
        <input
          v-model="newTask.name"
          type="text"
          placeholder="Enter task name..."
          class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div class="flex space-x-3">
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Date</label
          >
          <input
            v-model="newTask.date"
            type="date"
            class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Status</label
          >
          <select
            v-model="newTask.status"
            class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">No Status</option>
            <option value="PENDING">Pending</option>
            <option value="DONE">Done</option>
            <option value="APPROVED">Approved</option>
          </select>
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Comment</label
        >
        <textarea
          v-model="newTask.comment"
          rows="2"
          placeholder="Add a comment..."
          class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        ></textarea>
      </div>

      <div class="flex justify-end space-x-2">
        <button
          @click="cancelAdd"
          class="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors duration-200"
        >
          Cancel
        </button>
        <button
          @click="addTask"
          :disabled="!newTask.name.trim()"
          class="px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed rounded-md transition-colors duration-200"
        >
          Add Task
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";

const emit = defineEmits(["add-task"]);

const showForm = ref(false);
const newTask = reactive({
  name: "",
  date: "",
  comment: "",
  status: "",
});

const addTask = () => {
  if (newTask.name.trim()) {
    emit("add-task", { ...newTask });
    resetForm();
  }
};

const cancelAdd = () => {
  resetForm();
};

const resetForm = () => {
  showForm.value = false;
  newTask.name = "";
  newTask.date = "";
  newTask.comment = "";
  newTask.status = "";
};
</script>
