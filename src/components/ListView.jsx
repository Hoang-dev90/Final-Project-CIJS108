import React, { useState } from "react";
import { Table, Tag, Button, Space, Tabs, Pagination } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const ListView = ({ tasks = [], onTaskUpdate, onTaskDelete }) => {
  const [currentTab, setCurrentTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const priorityColors = {
    Low: "green",
    Medium: "blue",
    High: "orange",
    Urgent: "red",
  };

  const statusColors = {
    "To Do": "warning",
    "In Progress": "processing",
    "In Review": "default",
    Done: "success",
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 100,
      render: (text) => (
        <span style={{ color: "var(--text-secondary)" }}>{text}</span>
      ),
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
      render: (text) => (
        <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
          {text}
        </span>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status) => <Tag color={statusColors[status]}>{status}</Tag>,
    },
    {
      title: "Ưu tiên",
      dataIndex: "priority",
      key: "priority",
      width: 120,
      render: (priority) => (
        <Tag color={priorityColors[priority]}>{priority}</Tag>
      ),
    },
    {
      title: "Phụ trách",
      dataIndex: "author",
      key: "author",
      width: 150,
      render: (text) => (
        <span style={{ color: "var(--accent-color)" }}>{text}</span>
      ),
    },
    {
      title: "Hạn chót",
      dataIndex: "dueDate",
      key: "dueDate",
      width: 120,
      render: (date) => (
        <span style={{ color: "var(--text-secondary)" }}>{date || "-"}</span>
      ),
    },
    {
      title: "Tags",
      dataIndex: "tags",
      key: "tags",
      render: (tags) => (
        <>
          {tags &&
            tags.map((tag, index) => (
              <Tag key={index} style={{ marginBottom: 4 }}>
                {tag}
              </Tag>
            ))}
        </>
      ),
    },
    {
      title: "Actions",
      key: "action",
      width: 100,
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => onTaskUpdate?.(record)}
          />
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onTaskDelete?.(record.id)}
          />
        </Space>
      ),
    },
  ];

  const filteredTasks =
    currentTab === "all"
      ? tasks
      : tasks.filter((task) => task.status === currentTab);

  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const tabItems = [
    { key: "all", label: `All (${tasks.length})` },
    {
      key: "To Do",
      label: `To Do (${tasks.filter((t) => t.status === "To Do").length})`,
    },
    {
      key: "In Progress",
      label: `In Progress (${tasks.filter((t) => t.status === "In Progress").length})`,
    },
    {
      key: "In Review",
      label: `In Review (${tasks.filter((t) => t.status === "In Review").length})`,
    },
    {
      key: "Done",
      label: `Done (${tasks.filter((t) => t.status === "Done").length})`,
    },
  ];

  return (
    <div className="p-6">
      <h2
        className="text-2xl font-bold mb-6"
        style={{ color: "var(--accent-color)" }}
      >
        Task List
      </h2>

      <Tabs
        activeKey={currentTab}
        items={tabItems}
        onChange={(key) => {
          setCurrentTab(key);
          setCurrentPage(1);
        }}
        className="mb-4"
      />

      <Table
        columns={columns}
        dataSource={paginatedTasks}
        rowKey="id"
        pagination={false}
        style={{
          backgroundColor: "var(--bg-card)",
        }}
      />

      <div className="mt-4 flex justify-end">
        <Pagination
          current={currentPage}
          total={filteredTasks.length}
          pageSize={pageSize}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
          showTotal={(total) => `Total ${total} tasks`}
        />
      </div>
    </div>
  );
};

export default ListView;
