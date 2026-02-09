import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within TaskProvider");
  }
  return context;
};

const generateTasksForEmployee = (employee, baseIndex) => {
  const taskTemplates = {
    "To Do": [
      {
        title: "Review design mockups",
        description: "Review and provide feedback on design mockups",
        priority: "Medium",
      },
      {
        title: "Update project documentation",
        description: "Update technical documentation for the project",
        priority: "Low",
      },
      {
        title: "Prepare presentation slides",
        description: "Create slides for upcoming client meeting",
        priority: "High",
      },
      {
        title: "Code review for PR #123",
        description: "Review pull request and provide feedback",
        priority: "Medium",
      },
      {
        title: "Setup development environment",
        description: "Configure local development environment",
        priority: "Low",
      },
    ],
    "In Progress": [
      {
        title: "Implement new feature",
        description: "Develop new feature as per requirements",
        priority: "High",
      },
      {
        title: "Fix bug in login module",
        description: "Investigate and fix authentication issues",
        priority: "Urgent",
      },
      {
        title: "Database optimization",
        description: "Optimize database queries for better performance",
        priority: "Medium",
      },
    ],
    "In Review": [
      {
        title: "API integration testing",
        description: "Test API integrations with third-party services",
        priority: "High",
      },
      {
        title: "UI component refactoring",
        description: "Refactor UI components for better reusability",
        priority: "Medium",
      },
      {
        title: "Security audit review",
        description: "Review security audit findings and implement fixes",
        priority: "Urgent",
      },
      {
        title: "Performance testing",
        description: "Conduct performance testing on new modules",
        priority: "High",
      },
    ],
    Done: [
      {
        title: "Homepage redesign",
        description: "Complete redesign of homepage interface",
        priority: "High",
      },
      {
        title: "User authentication system",
        description: "Implement secure user authentication",
        priority: "Urgent",
      },
      {
        title: "Dashboard analytics",
        description: "Add analytics dashboard for users",
        priority: "Medium",
      },
      {
        title: "Email notification service",
        description: "Setup automated email notifications",
        priority: "Low",
      },
      {
        title: "Mobile responsive layout",
        description: "Make application mobile responsive",
        priority: "High",
      },
      {
        title: "Payment gateway integration",
        description: "Integrate payment processing system",
        priority: "Urgent",
      },
      {
        title: "Search functionality",
        description: "Implement advanced search features",
        priority: "Medium",
      },
      {
        title: "User profile page",
        description: "Create user profile management page",
        priority: "Medium",
      },
      {
        title: "Data export feature",
        description: "Add CSV/Excel export functionality",
        priority: "Low",
      },
      {
        title: "Help documentation",
        description: "Write comprehensive help documentation",
        priority: "Low",
      },
    ],
  };

  const tasks = [];
  let taskCounter = baseIndex;

  Object.entries(taskTemplates).forEach(([status, templates]) => {
    templates.forEach((template) => {
      const month = Math.floor(Math.random() * 12) + 1;
      const day = Math.floor(Math.random() * 28) + 1;

      tasks.push({
        id: `TASK${String(taskCounter).padStart(5, "0")}`,
        title: `${template.title} - ${employee.name}`,
        description: template.description,
        status: status,
        priority: template.priority,
        author: employee.name,
        assignees: [employee.name],
        tags: [employee.position],
        dueDate: `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      });
      taskCounter++;
    });
  });

  return tasks;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployeesAndGenerateTasks();
  }, []);

  const fetchEmployeesAndGenerateTasks = async () => {
    try {
      const response = await axios.get(
        "https://mindx-mockup-server.vercel.app/api/resources/users?apiKey=695138eafdb0c381f6e2b996",
      );

      const usersData = response.data.data?.data || [];

      const workingEmployees = usersData
        .filter(
          (user) =>
            (user.workStatus === "Active" || !user.workStatus) &&
            user.employeeId &&
            user.position,
        )
        .map((user) => ({
          id: user._id,
          employeeId: user.employeeId,
          name: user.fullName || user.name || "Unknown",
          position: user.position,
        }));

      let allTasks = [];
      let taskIndex = 1;

      workingEmployees.forEach((employee) => {
        const employeeTasks = generateTasksForEmployee(employee, taskIndex);
        allTasks = [...allTasks, ...employeeTasks];
        taskIndex += employeeTasks.length;
      });

      setTasks(allTasks);

      const initialHistory = allTasks.slice(0, 5).map((task, index) => ({
        timestamp: new Date(Date.now() - index * 3600000).toISOString(),
        action: "add",
        user: task.author,
        content: `Created task "${task.title}"`,
      }));

      setHistory(initialHistory);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreate = (task) => {
    setTasks([...tasks, task]);
    const newHistory = {
      timestamp: new Date().toISOString(),
      action: "add",
      user: "Current User",
      content: `Created task "${task.title}"`,
    };
    setHistory([newHistory, ...history]);
  };

  const handleTaskUpdate = (updatedTask) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
    const newHistory = {
      timestamp: new Date().toISOString(),
      action: "edit",
      user: "Current User",
      content: `Updated task "${updatedTask.title}"`,
    };
    setHistory([newHistory, ...history]);
  };

  const handleTaskDelete = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    setTasks(tasks.filter((t) => t.id !== taskId));
    const newHistory = {
      timestamp: new Date().toISOString(),
      action: "delete",
      user: "Current User",
      content: `Deleted task "${task?.title}"`,
    };
    setHistory([newHistory, ...history]);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        history,
        loading,
        handleTaskCreate,
        handleTaskUpdate,
        handleTaskDelete,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
