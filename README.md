# Vue 3 Tax Workflow Stepper

A comprehensive Vue 3 component for managing step-by-step tax-related workflows with real-time progress tracking and interactive task management.

## Features

### 🎯 Core Functionality

- **Step Categories**: Organized workflow with predefined categories (Payroll, Excel File, E-Filing, etc.)
- **Task Management**: Each step contains multiple tasks with individual tracking
- **Status Management**: Track task status (Pending, Done, Approved)
- **Date Tracking**: Date picker for each task
- **Comments**: Text area for task-specific notes
- **Real-time Progress**: Visual progress tracking with completion percentages

### 🎨 UI Features

- **Clean Modern Design**: Built with Tailwind CSS for professional appearance
- **Responsive Layout**: Works on desktop and mobile devices
- **Visual Status Indicators**: Color-coded backgrounds and badges for different statuses
- **Icon-based Actions**: Clean icon buttons for save, edit, and delete actions
- **Progress Visualization**: Sidebar with detailed progress charts and summaries
- **Interactive Forms**: Inline task addition with validation

### 🔧 Technical Features

- **Vue 3 Composition API**: Modern Vue.js development approach
- **Prop-based Configuration**: Flexible component that accepts different workflow types
- **Component Architecture**: Modular design with reusable sub-components
- **TypeScript Support**: Ready for TypeScript integration
- **Hot Module Replacement**: Fast development with Vite

## Quick Start

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Start Development Server**

   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5173/`

4. **Explore Features**
   - Switch between workflow types (Corporate Tax, Small Business, VAT Filing)
   - Add, edit, and delete tasks
   - Update task statuses and see real-time progress
   - Use date pickers and comment fields

## Usage

### Basic Component Usage

```vue
<template>
  <TaxWorkflowStepper
    :initial-steps="workflowData"
    workflow-title="My Tax Process"
  />
</template>

<script setup>
import TaxWorkflowStepper from "./components/TaxWorkflowStepper.vue";

const workflowData = [
  {
    category: "Payroll",
    tasks: [
      {
        name: "Collect payroll data",
        date: "2025-01-15",
        comment: "Monthly payroll processing",
        status: "DONE",
      },
    ],
  },
];
</script>
```

## Project Structure

```
src/
├── components/
│   ├── TaxWorkflowStepper.vue    # Main workflow component
│   ├── TaxWorkflowDemo.vue       # Demo with workflow type selector
│   ├── AddTaskForm.vue           # Form for adding new tasks
│   └── WorkflowProgress.vue      # Progress visualization sidebar
├── data/
│   └── taxWorkflowData.js        # Sample data structures
├── App.vue                       # Root component
└── main.js                       # Application entry point
```

**Built with Vue 3, Vite, and Tailwind CSS** 🚀
