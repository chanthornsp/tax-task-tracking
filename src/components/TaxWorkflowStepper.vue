<template>
  <div class="max-w-[1440px] mx-auto p-6 bg-gray-50 min-h-screen">
    <div class="grid grid-cols-1 xl:grid-cols-4 gap-6">
      <!-- Main Content -->
      <div class="xl:col-span-3">
        <div class="bg-white rounded-lg shadow-lg p-6">
          <h1 class="text-3xl font-bold text-gray-800 mb-8 text-center">
            {{ workflowTitle }}
          </h1>

          <!-- Step Navigation Header -->
          <div class="mb-8 bg-gray-100 rounded-lg p-4">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg font-semibold text-gray-700">
                Step {{ currentStepIndex + 1 }} of {{ steps.length }}
              </h2>
              <div class="text-sm text-gray-600">
                Progress:
                {{ Math.round(((currentStepIndex + 1) / steps.length) * 100) }}%
              </div>
            </div>

            <!-- Progress Bar -->
            <div class="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                class="bg-blue-600 h-2 rounded-full transition-all duration-300"
                :style="{
                  width: ((currentStepIndex + 1) / steps.length) * 100 + '%',
                }"
              ></div>
            </div>

            <!-- Step Navigation Dots -->
            <div class="flex justify-center space-x-2">
              <button
                v-for="(step, index) in steps"
                :key="index"
                @click="goToStep(index)"
                class="w-3 h-3 rounded-full transition-all duration-200"
                :class="{
                  'bg-blue-600': index === currentStepIndex,
                  'bg-green-500':
                    index < currentStepIndex && isStepCompleted(index),
                  'bg-gray-300':
                    index !== currentStepIndex &&
                    (!isStepCompleted(index) || index > currentStepIndex),
                  'cursor-pointer hover:scale-110': canNavigateToStep(index),
                  'cursor-not-allowed': !canNavigateToStep(index),
                }"
                :disabled="!canNavigateToStep(index)"
                :title="`${step.category} - ${getStepStatus(index)}`"
              ></button>
            </div>
          </div>

          <!-- Current Step Display -->
          <div v-if="currentStep" class="space-y-6">
            <div class="border border-gray-200 rounded-lg overflow-hidden">
              <!-- Category Header -->
              <div
                class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6"
              >
                <div class="flex items-center justify-between">
                  <h2 class="text-2xl font-semibold flex items-center">
                    <span
                      class="bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4"
                    >
                      {{ currentStepIndex + 1 }}
                    </span>
                    {{ currentStep.category }}
                  </h2>
                  <div class="text-blue-100 text-sm">
                    {{ getStepCompletionText() }}
                  </div>
                </div>
              </div>

              <!-- Tasks List -->
              <div class="bg-white">
                <div
                  v-for="(task, taskIndex) in currentStep.tasks"
                  :key="taskIndex"
                  class="border-b border-gray-100 last:border-b-0"
                  :class="{
                    'bg-yellow-50': task.status === 'PENDING',
                    'bg-green-50': task.status === 'DONE',
                    'bg-blue-50': task.status === 'APPROVED',
                  }"
                >
                  <div class="p-6">
                    <!-- Task Header -->
                    <div class="flex items-start justify-between mb-4">
                      <div class="flex items-center flex-1">
                        <!-- Task Number -->
                        <div
                          class="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600 mr-4"
                        >
                          {{ taskIndex + 1 }}
                        </div>

                        <!-- Task Name -->
                        <h3 class="text-xl font-medium text-gray-800 flex-1">
                          {{ task.name }}
                        </h3>

                        <!-- Status Badge -->
                        <div class="ml-4">
                          <span
                            v-if="task.status"
                            class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                            :class="{
                              'bg-yellow-200 text-yellow-800':
                                task.status === 'PENDING',
                              'bg-green-200 text-green-800':
                                task.status === 'DONE',
                              'bg-blue-200 text-blue-800':
                                task.status === 'APPROVED',
                            }"
                          >
                            {{ task.status }}
                          </span>
                        </div>
                      </div>
                    </div>

                    <!-- Task Details -->
                    <div class="ml-14 space-y-4">
                      <!-- Date Input -->
                      <div class="flex items-center space-x-4">
                        <label class="text-sm font-medium text-gray-600 w-20"
                          >Date:</label
                        >
                        <input
                          v-model="task.date"
                          type="date"
                          class="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          :class="{
                            'bg-yellow-100': task.status === 'PENDING',
                          }"
                        />
                      </div>

                      <!-- Comment Input -->
                      <div class="flex items-start space-x-4">
                        <label
                          class="text-sm font-medium text-gray-600 w-20 pt-2"
                          >Comment:</label
                        >
                        <textarea
                          v-model="task.comment"
                          rows="3"
                          placeholder="Add your comment here..."
                          class="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                          :class="{
                            'bg-yellow-100': task.status === 'PENDING',
                          }"
                        ></textarea>
                      </div>

                      <!-- Action Buttons -->
                      <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                          <!-- Save Button -->
                          <button
                            @click="saveTask(currentStepIndex, taskIndex)"
                            class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                            title="Save Task"
                          >
                            <svg
                              class="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12"
                              ></path>
                            </svg>
                            Save
                          </button>

                          <!-- Status Update Buttons -->
                          <select
                            v-model="task.status"
                            @change="
                              updateTaskStatus(currentStepIndex, taskIndex)
                            "
                            class="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Set Status</option>
                            <option value="PENDING">Pending</option>
                            <option value="DONE">Done</option>
                            <option value="APPROVED">Approved</option>
                          </select>
                        </div>

                        <!-- Task Actions -->
                        <div class="flex items-center space-x-2">
                          <!-- Edit Button -->
                          <button
                            @click="editTask(currentStepIndex, taskIndex)"
                            class="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                            title="Edit Task"
                          >
                            <svg
                              class="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              ></path>
                            </svg>
                          </button>

                          <!-- Delete Button -->
                          <button
                            @click="deleteTask(currentStepIndex, taskIndex)"
                            class="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200"
                            title="Delete Task"
                          >
                            <svg
                              class="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              ></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Add Task Form -->
                <div class="p-6 border-t border-gray-100">
                  <AddTaskForm
                    @add-task="(task) => addNewTask(currentStepIndex, task)"
                  />
                </div>
              </div>
            </div>

            <!-- Navigation Buttons -->
            <div class="flex items-center justify-between mt-8">
              <button
                @click="previousStep"
                :disabled="currentStepIndex === 0"
                class="inline-flex items-center px-6 py-3 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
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
                    d="M15 19l-7-7 7-7"
                  ></path>
                </svg>
                Previous
              </button>

              <div class="text-center">
                <div class="text-sm text-gray-600 mb-1">
                  Current Step Completion
                </div>
                <div
                  class="text-lg font-semibold"
                  :class="{
                    'text-green-600': isStepCompleted(currentStepIndex),
                    'text-yellow-600':
                      !isStepCompleted(currentStepIndex) &&
                      hasStartedTasks(currentStepIndex),
                    'text-gray-500': !hasStartedTasks(currentStepIndex),
                  }"
                >
                  {{ getCurrentStepProgress() }}
                </div>
              </div>

              <button
                @click="nextStep"
                :disabled="!canProceedToNext()"
                class="inline-flex items-center px-6 py-3 rounded-md transition-colors duration-200"
                :class="{
                  'bg-blue-600 text-white hover:bg-blue-700':
                    canProceedToNext(),
                  'bg-gray-200 text-gray-500 cursor-not-allowed':
                    !canProceedToNext(),
                }"
                :title="
                  canProceedToNext()
                    ? 'Go to next step'
                    : 'Complete current step tasks to proceed'
                "
              >
                <span v-if="currentStepIndex === steps.length - 1">Finish</span>
                <span v-else>Next</span>
                <svg
                  v-if="currentStepIndex < steps.length - 1"
                  class="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
                <svg
                  v-else
                  class="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          <!-- Completion Message -->
          <div
            v-if="isAllCompleted()"
            class="mt-8 bg-green-50 border border-green-200 rounded-lg p-6 text-center"
          >
            <svg
              class="w-16 h-16 text-green-500 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <h3 class="text-2xl font-bold text-green-800 mb-2">
              Workflow Completed!
            </h3>
            <p class="text-green-700">
              All steps in the tax workflow have been completed successfully.
            </p>
          </div>
        </div>
      </div>

      <!-- Sidebar with Progress -->
      <div class="xl:col-span-1">
        <div class="sticky top-6">
          <WorkflowProgress :steps="steps" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import AddTaskForm from "./AddTaskForm.vue";
import WorkflowProgress from "./WorkflowProgress.vue";

// Props
const props = defineProps({
  initialSteps: {
    type: Array,
    default: () => [],
  },
  workflowTitle: {
    type: String,
    default: "Tax Workflow Process",
  },
});

// Sample data structure - will be replaced by props
const defaultSteps = [
  {
    category: "Payroll",
    tasks: [
      {
        name: "Sent payroll file for checking",
        date: "2025-01-15",
        comment: "Sent to accounting department",
        status: "DONE",
      },
      {
        name: "Received checking payroll file done",
        date: "",
        comment: "",
        status: "PENDING",
      },
      {
        name: "Input into e-filing",
        date: "",
        comment: "",
        status: "",
      },
    ],
  },
  {
    category: "Excel File",
    tasks: [
      {
        name: "Prepare Excel template",
        date: "",
        comment: "",
        status: "",
      },
      {
        name: "Validate data accuracy",
        date: "",
        comment: "",
        status: "",
      },
      {
        name: "Upload to system",
        date: "",
        comment: "",
        status: "",
      },
    ],
  },
  {
    category: "Final Approval",
    tasks: [
      {
        name: "Final check before declare",
        date: "",
        comment: "",
        status: "PENDING",
      },
      {
        name: "Manager approval",
        date: "",
        comment: "",
        status: "",
      },
    ],
  },
];

const steps = ref(
  props.initialSteps.length > 0 ? [...props.initialSteps] : defaultSteps
);

// Current step tracking
const currentStepIndex = ref(0);

// Watch for changes in initialSteps prop
watch(
  () => props.initialSteps,
  (newSteps) => {
    if (newSteps && newSteps.length > 0) {
      steps.value = [...newSteps];
      // Reset to first step when new data is loaded
      currentStepIndex.value = 0;
    }
  },
  { deep: true }
);

// Computed properties
const currentStep = computed(() => {
  return steps.value[currentStepIndex.value] || null;
});

const totalTasks = computed(() => {
  return steps.value.reduce(
    (total, category) => total + category.tasks.length,
    0
  );
});

const completedTasks = computed(() => {
  return steps.value.reduce((total, category) => {
    return (
      total +
      category.tasks.filter(
        (task) => task.status === "DONE" || task.status === "APPROVED"
      ).length
    );
  }, 0);
});

const pendingTasks = computed(() => {
  return steps.value.reduce((total, category) => {
    return (
      total + category.tasks.filter((task) => task.status === "PENDING").length
    );
  }, 0);
});

// Step navigation methods
const isStepCompleted = (stepIndex) => {
  const step = steps.value[stepIndex];
  if (!step || step.tasks.length === 0) return false;

  return step.tasks.every(
    (task) => task.status === "DONE" || task.status === "APPROVED"
  );
};

const hasStartedTasks = (stepIndex) => {
  const step = steps.value[stepIndex];
  if (!step) return false;

  return step.tasks.some(
    (task) =>
      task.status === "PENDING" ||
      task.status === "DONE" ||
      task.status === "APPROVED"
  );
};

const canNavigateToStep = (stepIndex) => {
  // Can always go to current step or previous steps
  if (stepIndex <= currentStepIndex.value) return true;

  // Can go to next step only if current step is completed
  if (stepIndex === currentStepIndex.value + 1) {
    return isStepCompleted(currentStepIndex.value);
  }

  // Cannot skip steps
  return false;
};

const canProceedToNext = () => {
  // Allow proceeding if current step is completed OR if it's the last step
  return (
    isStepCompleted(currentStepIndex.value) ||
    currentStepIndex.value === steps.value.length - 1
  );
};

const getStepStatus = (stepIndex) => {
  if (isStepCompleted(stepIndex)) return "Completed";
  if (hasStartedTasks(stepIndex)) return "In Progress";
  return "Not Started";
};

const getStepCompletionText = () => {
  if (!currentStep.value) return "";

  const completed = currentStep.value.tasks.filter(
    (task) => task.status === "DONE" || task.status === "APPROVED"
  ).length;
  const total = currentStep.value.tasks.length;

  return `${completed}/${total} tasks completed`;
};

const getCurrentStepProgress = () => {
  if (!currentStep.value) return "0%";

  const completed = currentStep.value.tasks.filter(
    (task) => task.status === "DONE" || task.status === "APPROVED"
  ).length;
  const total = currentStep.value.tasks.length;

  return `${Math.round((completed / total) * 100)}%`;
};

const isAllCompleted = () => {
  return steps.value.every((step, index) => isStepCompleted(index));
};

// Navigation actions
const goToStep = (stepIndex) => {
  if (canNavigateToStep(stepIndex)) {
    currentStepIndex.value = stepIndex;
  }
};

const nextStep = () => {
  if (currentStepIndex.value < steps.value.length - 1 && canProceedToNext()) {
    currentStepIndex.value++;
  }
};

const previousStep = () => {
  if (currentStepIndex.value > 0) {
    currentStepIndex.value--;
  }
};

// Task management methods
const saveTask = (categoryIndex, taskIndex) => {
  const task = steps.value[categoryIndex].tasks[taskIndex];
  console.log("Saving task:", {
    category: steps.value[categoryIndex].category,
    task: task.name,
    date: task.date,
    comment: task.comment,
    status: task.status,
  });

  // Mock API call simulation
  setTimeout(() => {
    alert(`Task "${task.name}" saved successfully!`);
  }, 500);
};

const updateTaskStatus = (categoryIndex, taskIndex) => {
  const task = steps.value[categoryIndex].tasks[taskIndex];
  console.log("Status updated:", {
    category: steps.value[categoryIndex].category,
    task: task.name,
    newStatus: task.status,
  });
};

const editTask = (categoryIndex, taskIndex) => {
  const task = steps.value[categoryIndex].tasks[taskIndex];
  console.log("Editing task:", task.name);
};

const deleteTask = (categoryIndex, taskIndex) => {
  const task = steps.value[categoryIndex].tasks[taskIndex];
  if (confirm(`Are you sure you want to delete "${task.name}"?`)) {
    steps.value[categoryIndex].tasks.splice(taskIndex, 1);
    console.log("Task deleted:", task.name);
  }
};

const addNewTask = (categoryIndex, newTask) => {
  steps.value[categoryIndex].tasks.push({
    name: newTask.name,
    date: newTask.date || "",
    comment: newTask.comment || "",
    status: newTask.status || "",
  });
  console.log("New task added:", newTask.name);
};

// Initialize to first incomplete step
onMounted(() => {
  // Find the first incomplete step and navigate to it
  for (let i = 0; i < steps.value.length; i++) {
    if (!isStepCompleted(i)) {
      currentStepIndex.value = i;
      break;
    }
  }
  console.log("Tax Workflow Stepper component mounted");
});
</script>

<style scoped>
/* Additional custom styles if needed */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
