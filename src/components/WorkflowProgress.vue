<template>
  <div class="bg-white rounded-lg border border-gray-200 p-6">
    <h3 class="text-lg font-semibold text-gray-800 mb-4">Workflow Progress</h3>

    <!-- Overall Progress Bar -->
    <div class="mb-6">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-medium text-gray-700"
          >Overall Completion</span
        >
        <span class="text-sm font-medium text-gray-700"
          >{{ overallPercentage }}%</span
        >
      </div>
      <div class="w-full bg-gray-200 rounded-full h-3">
        <div
          class="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500 ease-out"
          :style="{ width: overallPercentage + '%' }"
        ></div>
      </div>
    </div>

    <!-- Category Progress -->
    <div class="space-y-4">
      <div
        v-for="(category, index) in categoryProgress"
        :key="index"
        class="border border-gray-100 rounded-lg p-4"
      >
        <div class="flex justify-between items-center mb-2">
          <h4 class="text-sm font-medium text-gray-700">{{ category.name }}</h4>
          <div class="flex items-center space-x-2">
            <span class="text-xs text-gray-500">
              {{ category.completed }}/{{ category.total }}
            </span>
            <span class="text-sm font-medium text-gray-700">
              {{ category.percentage }}%
            </span>
          </div>
        </div>

        <div class="w-full bg-gray-200 rounded-full h-2">
          <div
            class="h-2 rounded-full transition-all duration-300 ease-out"
            :class="{
              'bg-green-500': category.percentage === 100,
              'bg-yellow-500':
                category.percentage > 0 && category.percentage < 100,
              'bg-gray-300': category.percentage === 0,
            }"
            :style="{ width: category.percentage + '%' }"
          ></div>
        </div>

        <!-- Task Status Indicators -->
        <div class="flex items-center space-x-1 mt-2">
          <div
            v-for="(task, taskIndex) in category.tasks"
            :key="taskIndex"
            class="w-3 h-3 rounded-full border-2 border-white"
            :class="{
              'bg-green-500':
                task.status === 'DONE' || task.status === 'APPROVED',
              'bg-yellow-500': task.status === 'PENDING',
              'bg-gray-300': !task.status,
            }"
            :title="task.name + ' - ' + (task.status || 'No Status')"
          ></div>
        </div>
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="mt-6 grid grid-cols-2 gap-4">
      <div class="text-center p-3 bg-green-50 rounded-lg">
        <div class="text-lg font-bold text-green-600">{{ totalCompleted }}</div>
        <div class="text-xs text-green-700">Completed Tasks</div>
      </div>
      <div class="text-center p-3 bg-yellow-50 rounded-lg">
        <div class="text-lg font-bold text-yellow-600">{{ totalPending }}</div>
        <div class="text-xs text-yellow-700">Pending Tasks</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  steps: {
    type: Array,
    required: true,
  },
});

const categoryProgress = computed(() => {
  return props.steps.map((category) => {
    const total = category.tasks.length;
    const completed = category.tasks.filter(
      (task) => task.status === "DONE" || task.status === "APPROVED"
    ).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      name: category.category,
      total,
      completed,
      percentage,
      tasks: category.tasks,
    };
  });
});

const totalCompleted = computed(() => {
  return props.steps.reduce((total, category) => {
    return (
      total +
      category.tasks.filter(
        (task) => task.status === "DONE" || task.status === "APPROVED"
      ).length
    );
  }, 0);
});

const totalPending = computed(() => {
  return props.steps.reduce((total, category) => {
    return (
      total + category.tasks.filter((task) => task.status === "PENDING").length
    );
  }, 0);
});

const totalTasks = computed(() => {
  return props.steps.reduce(
    (total, category) => total + category.tasks.length,
    0
  );
});

const overallPercentage = computed(() => {
  return totalTasks.value > 0
    ? Math.round((totalCompleted.value / totalTasks.value) * 100)
    : 0;
});
</script>
