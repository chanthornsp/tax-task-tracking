// Sample data structure for the Tax Workflow Stepper component
// This demonstrates the flexibility of the component with different tax scenarios

export const taxWorkflowData = {
  // Standard Corporate Tax Workflow
  corporate: [
    {
      category: "Payroll Processing",
      tasks: [
        { 
          name: "Collect employee payroll data", 
          date: "2025-01-10", 
          comment: "Received all monthly timesheets", 
          status: "DONE" 
        },
        { 
          name: "Calculate gross salary and deductions", 
          date: "2025-01-12", 
          comment: "Used approved payroll software", 
          status: "DONE" 
        },
        { 
          name: "Sent payroll file for checking", 
          date: "2025-01-15", 
          comment: "Sent to accounting department", 
          status: "DONE" 
        },
        { 
          name: "Received checking payroll file done", 
          date: "", 
          comment: "", 
          status: "PENDING" 
        },
        { 
          name: "Input into e-filing system", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "Excel File Preparation",
      tasks: [
        { 
          name: "Prepare Excel template", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Validate data accuracy", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Cross-check with payroll records", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Upload to GDT system", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "E-Filing Process",
      tasks: [
        { 
          name: "Login to GDT e-filing portal", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Submit electronic filing", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Receive acknowledgment receipt", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Download official receipt", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "Payment Request",
      tasks: [
        { 
          name: "Calculate total tax liability", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Prepare payment request form", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Submit for management approval", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Receive payment authorization", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "Tax Payment to GDT",
      tasks: [
        { 
          name: "Generate payment slip from GDT portal", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Process bank transfer to GDT", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Obtain payment confirmation", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Update payment status in system", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "Tax Return Submission",
      tasks: [
        { 
          name: "Compile all supporting documents", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Prepare final tax return", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Internal review and validation", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Submit tax return to GDT", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "Final Approval & Documentation",
      tasks: [
        { 
          name: "Final check before declare", 
          date: "", 
          comment: "Requires thorough review of all documents", 
          status: "PENDING" 
        },
        { 
          name: "Finance manager approval", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "CEO final sign-off", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Archive all documentation", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    }
  ],

  // Small Business Tax Workflow (Simplified)
  smallBusiness: [
    {
      category: "Income Documentation",
      tasks: [
        { 
          name: "Collect all sales invoices", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Record cash transactions", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Calculate total gross income", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "Expense Tracking",
      tasks: [
        { 
          name: "Organize business expense receipts", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Calculate deductible expenses", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Prepare expense summary", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "Tax Calculation & Filing",
      tasks: [
        { 
          name: "Calculate net taxable income", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "File tax return", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Pay calculated tax amount", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    }
  ],

  // VAT Filing Workflow
  vat: [
    {
      category: "VAT Input Collection",
      tasks: [
        { 
          name: "Collect VAT input invoices", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Verify VAT input eligibility", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Calculate total VAT input", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "VAT Output Calculation",
      tasks: [
        { 
          name: "Review all sales transactions", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Calculate VAT output on sales", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Prepare VAT output summary", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    },
    {
      category: "VAT Filing & Payment",
      tasks: [
        { 
          name: "Calculate net VAT liability", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "File VAT return electronically", 
          date: "", 
          comment: "", 
          status: "" 
        },
        { 
          name: "Pay VAT liability to GDT", 
          date: "", 
          comment: "", 
          status: "" 
        }
      ]
    }
  ]
}

// Status options for dropdowns
export const statusOptions = [
  { value: '', label: 'No Status', color: 'gray' },
  { value: 'PENDING', label: 'Pending', color: 'yellow' },
  { value: 'DONE', label: 'Done', color: 'green' },
  { value: 'APPROVED', label: 'Approved', color: 'blue' },
  { value: 'REJECTED', label: 'Rejected', color: 'red' },
  { value: 'IN_REVIEW', label: 'In Review', color: 'purple' }
]

// Category icons (you can use these with icon libraries)
export const categoryIcons = {
  'Payroll': '👥',
  'Payroll Processing': '👥',
  'Excel File': '📊',
  'Excel File Preparation': '📊',
  'E-Filing': '💻',
  'E-Filing Process': '💻',
  'Request Payment': '💰',
  'Payment Request': '💰',
  'Pay Tax to GDT': '🏛️',
  'Tax Payment to GDT': '🏛️',
  'Tax Return': '📄',
  'Tax Return Submission': '📄',
  'Final Approval': '✅',
  'Final Approval & Documentation': '✅',
  'Income Documentation': '📋',
  'Expense Tracking': '🧾',
  'Tax Calculation & Filing': '🧮',
  'VAT Input Collection': '📥',
  'VAT Output Calculation': '📤',
  'VAT Filing & Payment': '💳'
}
