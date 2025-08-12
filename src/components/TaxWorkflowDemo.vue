<template>
  <div class="max-w-[1440px] mx-auto p-6 bg-gray-50 min-h-screen">
    <!-- Header with Workflow Selection -->
    <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div class="text-center mb-6">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">
          Tax Workflow Management System
        </h1>
        <p class="text-gray-600">
          Streamline your tax compliance process with step-by-step workflow
          tracking
        </p>
      </div>

      <!-- Workflow Type Selector -->
      <div class="flex flex-wrap justify-center gap-4">
        <button
          v-for="(workflowType, key) in workflowTypes"
          :key="key"
          @click="selectedWorkflow = key"
          class="px-6 py-3 rounded-lg font-medium transition-all duration-200"
          :class="{
            'bg-blue-600 text-white shadow-lg': selectedWorkflow === key,
            'bg-gray-100 text-gray-700 hover:bg-gray-200':
              selectedWorkflow !== key,
          }"
        >
          <span class="mr-2">{{ workflowType.icon }}</span>
          {{ workflowType.name }}
        </button>
      </div>
    </div>

    <!-- Main Workflow Component -->
    <TaxWorkflowStepper
      :key="selectedWorkflow"
      :initial-steps="getCurrentWorkflowData()"
      :workflow-title="workflowTypes[selectedWorkflow].name"
    />

    <!-- Footer -->
    <div class="mt-8 text-center">
      <div class="bg-white rounded-lg shadow p-4">
        <p class="text-sm text-gray-600">
          <span class="font-medium">Tax Workflow System</span> - Designed for
          efficient tax compliance management in Cambodia
        </p>
        <div class="mt-2 flex justify-center space-x-4 text-xs text-gray-500">
          <span>✅ GDT Compliant</span>
          <span>📊 Real-time Progress</span>
          <span>💾 Auto-save</span>
          <span>📱 Responsive Design</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import TaxWorkflowStepper from "./TaxWorkflowStepper.vue";
import { taxWorkflowData } from "../data/taxWorkflowData.js";

const selectedWorkflow = ref("corporate");

const workflowTypes = {
  corporate: {
    name: "Corporate Tax",
    icon: "🏢",
    description: "Full corporate tax filing workflow",
  },
  smallBusiness: {
    name: "Small Business",
    icon: "🏪",
    description: "Simplified workflow for small businesses",
  },
  vat: {
    name: "VAT Filing",
    icon: "🧾",
    description: "Value Added Tax filing process",
  },
};

const getCurrentWorkflowData = () => {
  return taxWorkflowData[selectedWorkflow.value] || taxWorkflowData.corporate;
};
</script>

<style scoped>
/* Custom animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Button hover effects */
button {
  transition: all 0.2s ease;
}

button:hover {
  transform: translateY(-1px);
}

button:active {
  transform: translateY(0);
}
</style>
