import React from "react";
import { Card, Row, Col, Statistic, Table, Tag } from "antd";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  FileTextOutlined,
  PercentageOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Doughnut, Bar } from "react-chartjs-2";
import { useTasks } from "../context/TaskContext";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const TaskDashboard = () => {
  const { tasks } = useTasks();

  const totalTasks = tasks.length;
  const todoTasks = tasks.filter((t) => t.status === "To Do").length;
  const doneTasks = tasks.filter((t) => t.status === "Done").length;
  const highPriority = tasks.filter(
    (t) => t.priority === "High" || t.priority === "Urgent",
  ).length;
  const completionRate =
    totalTasks > 0 ? ((doneTasks / totalTasks) * 100).toFixed(1) : 0;

  const statusData = {
    labels: ["To Do", "In Progress", "In Review", "Done"],
    datasets: [
      {
        data: [
          tasks.filter((t) => t.status === "To Do").length,
          tasks.filter((t) => t.status === "In Progress").length,
          tasks.filter((t) => t.status === "In Review").length,
          tasks.filter((t) => t.status === "Done").length,
        ],
        backgroundColor: ["#ffd166", "#64ffda", "#9b59b6", "#06d6a0"],
      },
    ],
  };

  const priorityData = {
    labels: ["Low", "Medium", "High", "Urgent"],
    datasets: [
      {
        label: "Count",
        data: [
          tasks.filter((t) => t.priority === "Low").length,
          tasks.filter((t) => t.priority === "Medium").length,
          tasks.filter((t) => t.priority === "High").length,
          tasks.filter((t) => t.priority === "Urgent").length,
        ],
        backgroundColor: ["#06d6a0", "#64ffda", "#ffd166", "#ff6b6b"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#ccd6f6",
          padding: 15,
        },
      },
    },
  };

  const barChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        ticks: { color: "#8892b0" },
        grid: { color: "rgba(136, 146, 176, 0.1)" },
      },
      x: {
        ticks: { color: "#8892b0" },
        grid: { color: "rgba(136, 146, 176, 0.1)" },
      },
    },
  };

  const getTeamStatistics = () => {
    const employeeStats = {};

    tasks.forEach((task) => {
      if (task.assignees && task.assignees.length > 0) {
        task.assignees.forEach((assignee) => {
          if (!employeeStats[assignee]) {
            employeeStats[assignee] = {
              name: assignee,
              total: 0,
              toDo: 0,
              inProgress: 0,
              inReview: 0,
              done: 0,
            };
          }

          employeeStats[assignee].total++;

          switch (task.status) {
            case "To Do":
              employeeStats[assignee].toDo++;
              break;
            case "In Progress":
              employeeStats[assignee].inProgress++;
              break;
            case "In Review":
              employeeStats[assignee].inReview++;
              break;
            case "Done":
              employeeStats[assignee].done++;
              break;
            default:
              break;
          }
        });
      }
    });

    return Object.values(employeeStats).map((stat, index) => ({
      key: index,
      ...stat,
      completionRate:
        stat.total > 0 ? ((stat.done / stat.total) * 100).toFixed(1) : 0,
    }));
  };

  const teamStats = getTeamStatistics();

  const columns = [
    {
      title: "Employee",
      dataIndex: "name",
      key: "name",
      fixed: "left",
      render: (text) => (
        <span style={{ fontWeight: 600, color: "#1f2937" }}>{text}</span>
      ),
    },
    {
      title: "Total Tasks",
      dataIndex: "total",
      key: "total",
      align: "center",
      sorter: (a, b) => a.total - b.total,
      render: (value) => (
        <Tag color="blue" style={{ minWidth: "40px", textAlign: "center" }}>
          {value}
        </Tag>
      ),
    },
    {
      title: "To Do",
      dataIndex: "toDo",
      key: "toDo",
      align: "center",
      sorter: (a, b) => a.toDo - b.toDo,
      render: (value) => (
        <Tag color="default" style={{ minWidth: "30px", textAlign: "center" }}>
          {value}
        </Tag>
      ),
    },
    {
      title: "In Progress",
      dataIndex: "inProgress",
      key: "inProgress",
      align: "center",
      sorter: (a, b) => a.inProgress - b.inProgress,
      render: (value) => (
        <Tag
          color="processing"
          style={{ minWidth: "30px", textAlign: "center" }}
        >
          {value}
        </Tag>
      ),
    },
    {
      title: "In Review",
      dataIndex: "inReview",
      key: "inReview",
      align: "center",
      sorter: (a, b) => a.inReview - b.inReview,
      render: (value) => (
        <Tag color="warning" style={{ minWidth: "30px", textAlign: "center" }}>
          {value}
        </Tag>
      ),
    },
    {
      title: "Done",
      dataIndex: "done",
      key: "done",
      align: "center",
      sorter: (a, b) => a.done - b.done,
      render: (value) => (
        <Tag color="success" style={{ minWidth: "30px", textAlign: "center" }}>
          {value}
        </Tag>
      ),
    },
    {
      title: "Completion Rate",
      dataIndex: "completionRate",
      key: "completionRate",
      align: "center",
      sorter: (a, b) => a.completionRate - b.completionRate,
      render: (value) => (
        <span style={{ fontWeight: 600, color: "#16a34a" }}>{value}%</span>
      ),
    },
  ];

  return (
    <div className="p-6">
      <h2
        className="text-2xl font-bold mb-6"
        style={{ color: "var(--accent-color)" }}
      >
        Dashboard
      </h2>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} md={8} lg={4}>
          <Card>
            <Statistic
              title="Total Tasks"
              value={totalTasks}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: "var(--accent-color)" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={4}>
          <Card>
            <Statistic
              title="To Do"
              value={todoTasks}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: "var(--warning)" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={4}>
          <Card>
            <Statistic
              title="Done"
              value={doneTasks}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: "var(--success)" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={4}>
          <Card>
            <Statistic
              title="High Priority"
              value={highPriority}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: "var(--danger)" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={4}>
          <Card>
            <Statistic
              title="Completion Rate"
              value={completionRate}
              prefix={<PercentageOutlined />}
              suffix="%"
              valueStyle={{ color: "#9b59b6" }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Task Status" style={{ height: "400px" }}>
            <div style={{ height: "300px" }}>
              <Doughnut data={statusData} options={chartOptions} />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Priority Level" style={{ height: "400px" }}>
            <div style={{ height: "300px" }}>
              <Bar data={priorityData} options={barChartOptions} />
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            title={
              <span>
                <TeamOutlined style={{ marginRight: 8 }} />
                Team Task Statistics
              </span>
            }
          >
            <Table
              columns={columns}
              dataSource={teamStats}
              pagination={false}
              bordered
              scroll={{ x: 800 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default TaskDashboard;
