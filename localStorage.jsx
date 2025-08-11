const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Sales Report",
        description: "Compile the Q2 sales report and send it to management.",
        date: "2025-08-01",
        category: "Reporting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Client Follow-up",
        description: "Call top 5 clients for feedback.",
        date: "2025-08-03",
        category: "Client Management",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Update CRM",
        description: "Add recent interactions to CRM.",
        date: "2025-08-05",
        category: "CRM",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Design Mockups",
        description: "Create UI mockups for the dashboard redesign.",
        date: "2025-08-04",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team Meeting",
        description: "Present mockup ideas to the design team.",
        date: "2025-08-05",
        category: "Meetings",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Style Guide Update",
        description: "Revise design system with new fonts and colors.",
        date: "2025-08-02",
        category: "Design",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Test Responsive Design",
        description: "Ensure mobile compatibility across all screens.",
        date: "2025-08-06",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Database Cleanup",
        description: "Remove outdated user data from the system.",
        date: "2025-08-01",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Security Audit",
        description: "Perform monthly security audit and patch vulnerabilities.",
        date: "2025-08-02",
        category: "Security",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Server Maintenance",
        description: "Restart servers after deploying updates.",
        date: "2025-08-04",
        category: "IT",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Social Media Calendar",
        description: "Plan and schedule posts for August.",
        date: "2025-08-01",
        category: "Marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Influencer Outreach",
        description: "Contact 5 influencers for product promotions.",
        date: "2025-08-03",
        category: "Marketing",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Ad Campaign Review",
        description: "Analyze the performance of the current ad campaign.",
        date: "2025-08-04",
        category: "Analytics",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "SEO Optimization",
        description: "Improve ranking of landing pages.",
        date: "2025-08-05",
        category: "SEO",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Blog Post Draft",
        description: "Write a blog about our latest feature release.",
        date: "2025-08-06",
        category: "Content",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Bug Fix #432",
        description: "Resolve issue with user login on mobile.",
        date: "2025-08-02",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review pull requests from junior devs.",
        date: "2025-08-03",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Unit Testing",
        description: "Write unit tests for new components.",
        date: "2025-08-04",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Merge Hotfix",
        description: "Deploy hotfix for production crash.",
        date: "2025-08-05",
        category: "Deployment",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Refactor Auth Module",
        description: "Clean up and optimize authentication code.",
        date: "2025-08-06",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Documentation Update",
        description: "Update README and API docs.",
        date: "2025-08-01",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  }
];


const admin = [{
  "id": 1,
  "email": "admin@example.com",
  "password": "123"
}]

//it is used to set the local storage data ,where i have set the employees and admin data
//admin data is used to login as admin
// it is used in the page.js file
// it is used to set the local storage data when the page loads
// it is used to set the local storage data when the user logs in
// it is used to set the local storage data when the user signs up

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
}

export const getLocalStorage = () => {
 const employees = JSON.parse(localStorage.getItem('employees'));
 const admin =  JSON.parse(localStorage.getItem('admin'));
  console.log(employees ,admin)

}