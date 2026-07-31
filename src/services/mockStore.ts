const employees = [
  {
    id: "1",
    name: "Olivia Rhye",
    email: "olivia@peopleflow.io",
    role: "admin",
    title: "Head of People",
    department: "People Operations",
    avatar: "OR",
  },
  {
    id: "2",
    name: "Phoenix Baker",
    email: "phoenix@peopleflow.io",
    role: "employee",
    title: "Product Designer",
    department: "Design",
    avatar: "PB",
  },
];

export const store = {
  employees() {
    return JSON.parse(localStorage.getItem("pf_employees")) || employees;
  },

  projects() {
    return [
      { id: "1", name: "PeopleFlow Mobile", progress: 72, color: "#7667e8" },
      { id: "2", name: "Atlas Redesign", progress: 45, color: "#20b895" },
      { id: "3", name: "Northstar Platform", progress: 89, color: "#f59e0b" },
    ];
  },
};