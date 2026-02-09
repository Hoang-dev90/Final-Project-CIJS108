import React, { useState, useEffect } from "react";
import {
  Card,
  Tag,
  Space,
  Row,
  Col,
  Spin,
  message,
  Empty,
  Statistic,
  List,
  Avatar,
} from "antd";
import {
  UserOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useTasks } from "../context/TaskContext";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const EmployeeDetail = () => {
  const { employeeId } = useParams();
  const { tasks: allTasks } = useTasks();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tasks, setTasks] = useState([]);

  const positionColors = {
    Designer: "#3357ff",
    "Draft Man": "#33ff57",
    "Lazer Programer": "#ff5733",
    "Bending Programer": "#f5ff33",
    "Head of Designer": "#ff33f5",
  };

  useEffect(() => {
    if (employeeId) {
      fetchEmployee();
    }
  }, [employeeId, allTasks]);

  const fetchEmployee = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://mindx-mockup-server.vercel.app/api/resources/users?apiKey=695138eafdb0c381f6e2b996",
      );

      const usersData = response.data.data?.data || [];
      const foundEmployee = usersData.find(
        (user) => user.employeeId === employeeId,
      );

      if (foundEmployee) {
        const employeeData = {
          id: foundEmployee._id,
          employeeId: foundEmployee.employeeId,
          name: foundEmployee.fullName || foundEmployee.name || "Unknown",
          position: foundEmployee.position,
          email: foundEmployee.email,
          avatarColor: positionColors[foundEmployee.position] || "#6366f1",
        };

        setEmployee(employeeData);

        const employeeTasks = allTasks.filter(
          (task) =>
            task.assignees && task.assignees.includes(employeeData.name),
        );
        setTasks(employeeTasks);
      } else {
        message.error("Employee not found");
      }
    } catch (error) {
      console.error("Error fetching employee:", error);
      message.error("Failed to load employee data");
    } finally {
      setLoading(false);
    }
  };

  const getMonthlyStats = (tasks) => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const monthlyData = months.map((month, index) => {
      const monthTasks = tasks.filter((task) => {
        if (!task.dueDate) return false;
        const taskMonth = new Date(task.dueDate).getMonth();
        return taskMonth === index;
      });

      const completed = monthTasks.filter((t) => t.status === "Done").length;
      const inProgress = monthTasks.filter(
        (t) => t.status === "In Progress",
      ).length;
      const todo = monthTasks.filter((t) => t.status === "To Do").length;

      return {
        month,
        completed,
        inProgress,
        todo,
        total: monthTasks.length,
      };
    });

    return monthlyData;
  };

  const getStatusStats = (tasks) => {
    const statusCount = {
      "To Do": 0,
      "In Progress": 0,
      "In Review": 0,
      Done: 0,
    };

    tasks.forEach((task) => {
      if (Object.prototype.hasOwnProperty.call(statusCount, task.status)) {
        statusCount[task.status]++;
      }
    });

    return Object.entries(statusCount).map(([name, value]) => ({
      name,
      value,
    }));
  };

  const COLORS = ["#ff4d4f", "#faad14", "#1890ff", "#52c41a"];

  const priorityColors = {
    Low: "default",
    Medium: "blue",
    High: "orange",
    Urgent: "red",
  };

  const statusColors = {
    "To Do": "default",
    "In Progress": "processing",
    "In Review": "warning",
    Done: "success",
  };

  if (loading) {
    return (
      <div className="p-6">
        <Spin size="large" />
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="p-6">
        <Empty description="Employee not found" />
      </div>
    );
  }

  const completedTasks = tasks.filter((t) => t.status === "Done");
  const inProgressTasks = tasks.filter(
    (t) => t.status === "In Progress" || t.status === "In Review",
  );

  return (
    <div className="p-6">
      <Space direction="vertical" size={24} style={{ width: "100%" }}>
        <Card
          title={
            <Space>
              <Avatar
                style={{
                  backgroundColor: employee.avatarColor,
                  fontWeight: "bold",
                }}
                size="large"
              >
                {employee.name.substring(0, 2).toUpperCase()}
              </Avatar>
              <div>
                <div style={{ fontSize: "18px" }}>{employee.name}</div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                  }}
                >
                  {employee.position} - {employee.employeeId}
                </div>
              </div>
            </Space>
          }
          style={{ backgroundColor: "#ffffff" }}
        >
          <Row gutter={16}>
            <Col span={8}>
              <Statistic
                title="Total Tasks"
                value={tasks.length}
                prefix={<BarChartOutlined />}
                valueStyle={{ color: "var(--accent-color)" }}
              />
            </Col>
            <Col span={8}>
              <Statistic
                title="Completed"
                value={completedTasks.length}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: "#52c41a" }}
              />
            </Col>
            <Col span={8}>
              <Statistic
                title="In Progress"
                value={inProgressTasks.length}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Col>
          </Row>
        </Card>

        <Card
          title="Annual Performance Statistics (2026)"
          style={{ backgroundColor: "#ffffff" }}
        >
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <h4 style={{ marginBottom: 16 }}>Monthly Task Completion</h4>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={getMonthlyStats(tasks)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="completed"
                    stroke="#52c41a"
                    name="Completed"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="inProgress"
                    stroke="#1890ff"
                    name="In Progress"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="todo"
                    stroke="#faad14"
                    name="To Do"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Col>

            <Col xs={24} md={12}>
              <h4 style={{ marginBottom: 16 }}>Task Status Distribution</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={getStatusStats(tasks)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {getStatusStats(tasks).map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Col>

            <Col xs={24} md={12}>
              <h4 style={{ marginBottom: 16 }}>Monthly Task Volume</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={getMonthlyStats(tasks)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="total"
                    fill="var(--accent-color)"
                    name="Total Tasks"
                  />
                </BarChart>
              </ResponsiveContainer>
            </Col>
          </Row>
        </Card>

        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Card
              title={
                <Space>
                  <ClockCircleOutlined style={{ color: "#1890ff" }} />
                  <span>In Progress Tasks ({inProgressTasks.length})</span>
                </Space>
              }
              style={{ backgroundColor: "#ffffff" }}
            >
              <List
                dataSource={inProgressTasks}
                renderItem={(task) => (
                  <List.Item
                    style={{
                      backgroundColor: "#f9fafb",
                      marginBottom: "8px",
                      borderRadius: "4px",
                      padding: "12px",
                    }}
                  >
                    <List.Item.Meta
                      title={
                        <div
                          style={{
                            color: "#111827",
                            fontWeight: 600,
                            fontSize: "14px",
                          }}
                        >
                          {task.title}
                        </div>
                      }
                      description={
                        <Space direction="vertical" size={4}>
                          <Space>
                            <Tag color={statusColors[task.status]}>
                              {task.status}
                            </Tag>
                            <Tag color={priorityColors[task.priority]}>
                              {task.priority}
                            </Tag>
                          </Space>
                          <span style={{ color: "#374151", fontSize: "13px" }}>
                            Due: {task.dueDate}
                          </span>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
                locale={{
                  emptyText: (
                    <Empty
                      description={
                        <span style={{ color: "#dde3eb", fontSize: "14px" }}>
                          No tasks in progress
                        </span>
                      }
                    />
                  ),
                }}
              />
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card
              title={
                <Space>
                  <CheckCircleOutlined style={{ color: "#52c41a" }} />
                  <span>Completed Tasks ({completedTasks.length})</span>
                </Space>
              }
              style={{ backgroundColor: "#ffffff" }}
            >
              <List
                dataSource={completedTasks}
                renderItem={(task) => (
                  <List.Item
                    style={{
                      backgroundColor: "#f0fdf4",
                      marginBottom: "8px",
                      borderRadius: "4px",
                      padding: "12px",
                    }}
                  >
                    <List.Item.Meta
                      title={
                        <div
                          style={{
                            color: "#dde3eb",
                            fontWeight: 600,
                            fontSize: "14px",
                          }}
                        >
                          {task.title}
                        </div>
                      }
                      description={
                        <Space direction="vertical" size={4}>
                          <Space>
                            <Tag color={statusColors[task.status]}>
                              {task.status}
                            </Tag>
                            <Tag color={priorityColors[task.priority]}>
                              {task.priority}
                            </Tag>
                          </Space>
                          <span style={{ color: "#dde3eb", fontSize: "13px" }}>
                            Completed: {task.dueDate}
                          </span>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
                locale={{
                  emptyText: (
                    <Empty
                      description={
                        <span style={{ color: "#dde3eb", fontSize: "14px" }}>
                          No completed tasks
                        </span>
                      }
                    />
                  ),
                }}
              />
            </Card>
          </Col>
        </Row>
      </Space>
    </div>
  );
};

export default EmployeeDetail;
