import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import MainLayout from "./components/MainLayout";
import TaskDashboard from "./components/TaskDashboard";
import KanbanBoard from "./components/KanbanBoard";
import ListView from "./components/ListView";
import CalendarView from "./components/CalendarView";
import HistoryView from "./components/HistoryView";
import UsersManagement from "./components/UsersManagement";
import EmployeeDetail from "./components/EmployeeDetail";
import { TaskProvider, useTasks } from "./context/TaskContext";
import "./App.css";

// Sample data
const sampleTasks = [
  {
    id: "TASK001",
    title: "Design homepage interface",
    description: "Design responsive interface for homepage",
    status: "In Progress",
    priority: "High",
    author: "John Doe",
    assignees: ["Jane Smith", "Bob Johnson"],
    tags: ["Frontend", "UI/UX"],
    dueDate: "2026-02-15",
  },
  {
    id: "TASK002",
    title: "Build backend API",
    description: "Build RESTful API for the system",
    status: "To Do",
    priority: "Urgent",
    author: "Mike Wilson",
    assignees: ["John Doe"],
    tags: ["Backend", "API"],
    dueDate: "2026-02-10",
  },
  {
    id: "TASK003",
    title: "Write test cases",
    description: "Write test cases for authentication module",
    status: "Done",
    priority: "Medium",
    author: "Sarah Brown",
    assignees: [],
    tags: ["Testing", "QA"],
    dueDate: "2026-01-28",
  },
  {
    id: "TASK004",
    title: "Optimize database performance",
    description: "Optimize queries and indexes in database",
    status: "In Review",
    priority: "High",
    author: "Tom Davis",
    assignees: ["John Doe", "Mike Wilson"],
    tags: ["Database", "Performance"],
    dueDate: "2026-02-20",
  },
  {
    id: "TASK005",
    title: "Update documentation",
    description: "Update system user guide documentation",
    status: "To Do",
    priority: "Low",
    author: "Emily White",
    assignees: [],
    tags: ["Documentation"],
    dueDate: "2026-03-01",
  },
];

const sampleUsers = [
  {
    id: "RV2026001",
    employeeId: "RV2026001",
    name: "John Doe",
    position: "Head of Designer",
    email: "john.doe@roeder.vn",
    avatarColor: "#ff33f5",
    permission: "Full Access",
  },
  {
    id: "RV2026002",
    employeeId: "RV2026002",
    name: "Jane Smith",
    position: "Designer",
    email: "jane.smith@roeder.vn",
    avatarColor: "#3357ff",
    permission: "Edit",
  },
  {
    id: "RV2026003",
    employeeId: "RV2026003",
    name: "Bob Johnson",
    position: "Lazer Programer",
    email: "bob.johnson@roeder.vn",
    avatarColor: "#ff5733",
    permission: "View Only",
  },
  {
    id: "RV2026004",
    employeeId: "RV2026004",
    name: "Tom Davis",
    position: "Bending Programer",
    email: "tom.davis@roeder.vn",
    avatarColor: "#f5ff33",
    permission: "Edit",
  },
];

const sampleHistory = [
  {
    timestamp: "2026-01-31T10:30:00",
    action: "add",
    user: "John Doe",
    content: 'Created task "Design homepage interface"',
  },
  {
    timestamp: "2026-01-31T09:15:00",
    action: "edit",
    user: "Jane Smith",
    content:
      'Updated task status "Build backend API" from "In Progress" to "To Do"',
  },
  {
    timestamp: "2026-01-30T16:45:00",
    action: "delete",
    user: "Bob Johnson",
    content: 'Deleted task "Fix bug login form"',
  },
  {
    timestamp: "2026-01-30T14:20:00",
    action: "add",
    user: "Tom Davis",
    content: 'Created task "Optimize database performance"',
  },
  {
    timestamp: "2026-01-29T11:30:00",
    action: "edit",
    user: "John Doe",
    content: 'Completed task "Write test cases"',
  },
];

function TaskManagerApp() {
  const {
    tasks,
    history,
    handleTaskCreate,
    handleTaskUpdate,
    handleTaskDelete,
  } = useTasks();
  const [users, setUsers] = useState(sampleUsers);

  const handleUserCreate = (user) => {
    setUsers([...users, user]);
  };

  const handleUserUpdate = (updatedUser) => {
    setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  const handleUserDelete = (userId) => {
    setUsers(users.filter((u) => u.id !== userId));
  };

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<TaskDashboard tasks={tasks} />} />
        <Route
          path="/kanban"
          element={
            <KanbanBoard
              tasks={tasks}
              onTaskCreate={handleTaskCreate}
              onTaskUpdate={handleTaskUpdate}
              onTaskDelete={handleTaskDelete}
            />
          }
        />
        <Route
          path="/list"
          element={
            <ListView
              tasks={tasks}
              onTaskUpdate={handleTaskUpdate}
              onTaskDelete={handleTaskDelete}
            />
          }
        />
        <Route path="/calendar" element={<CalendarView tasks={tasks} />} />
        <Route
          path="/history"
          element={<HistoryView historyData={history} />}
        />
        <Route path="/users" element={<UsersManagement />} />
        <Route path="/employee/:employeeId" element={<EmployeeDetail />} />
      </Routes>
    </MainLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/*" element={<TaskManagerApp />} />
        </Routes>
      </TaskProvider>
    </BrowserRouter>
  );
}

export default App;
