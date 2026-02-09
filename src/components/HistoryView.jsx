import React, { useState } from "react";
import { Table, Tag, DatePicker, Select, Input, Pagination, Space } from "antd";
import {
  PlusCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

const { Option } = Select;

const HistoryView = ({ historyData = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    date: null,
    action: "all",
    user: "all",
    search: "",
  });
  const pageSize = 15;

  const actionColors = {
    add: "success",
    edit: "processing",
    delete: "error",
  };

  const actionIcons = {
    add: <PlusCircleOutlined />,
    edit: <EditOutlined />,
    delete: <DeleteOutlined />,
  };

  const actionLabels = {
    add: "Add",
    edit: "Edit",
    delete: "Delete",
  };

  const columns = [
    {
      title: "Date & Time",
      dataIndex: "timestamp",
      key: "timestamp",
      width: 180,
      render: (text) => (
        <Space>
          <ClockCircleOutlined style={{ color: "var(--accent-color)" }} />
          <span style={{ color: "var(--text-primary)" }}>
            {dayjs(text).format("DD/MM/YYYY HH:mm")}
          </span>
        </Space>
      ),
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      width: 100,
      render: (action) => (
        <Tag icon={actionIcons[action]} color={actionColors[action]}>
          {actionLabels[action]}
        </Tag>
      ),
    },
    {
      title: "User",
      dataIndex: "user",
      key: "user",
      width: 150,
      render: (text) => (
        <span style={{ color: "var(--accent-color)" }}>{text}</span>
      ),
    },
    {
      title: "Content",
      dataIndex: "content",
      key: "content",
      render: (text) => (
        <span style={{ color: "var(--text-secondary)" }}>{text}</span>
      ),
    },
  ];

  const filteredData = historyData.filter((item) => {
    const matchDate =
      !filters.date ||
      dayjs(item.timestamp).format("YYYY-MM-DD") === filters.date;
    const matchAction =
      filters.action === "all" || item.action === filters.action;
    const matchUser = filters.user === "all" || item.user === filters.user;
    const matchSearch =
      !filters.search ||
      item.content.toLowerCase().includes(filters.search.toLowerCase());

    return matchDate && matchAction && matchUser && matchSearch;
  });

  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const uniqueUsers = [...new Set(historyData.map((item) => item.user))];

  return (
    <div className="p-6">
      <h2
        className="text-2xl font-bold mb-6"
        style={{ color: "var(--accent-color)" }}
      >
        Activity History
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label
            className="block mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Filter by Date
          </label>
          <DatePicker
            style={{ width: "100%" }}
            onChange={(date, dateString) => {
              setFilters({ ...filters, date: dateString });
              setCurrentPage(1);
            }}
            format="YYYY-MM-DD"
          />
        </div>

        <div>
          <label
            className="block mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Action
          </label>
          <Select
            style={{ width: "100%" }}
            value={filters.action}
            onChange={(value) => {
              setFilters({ ...filters, action: value });
              setCurrentPage(1);
            }}
          >
            <Option value="all">All</Option>
            <Option value="add">Add</Option>
            <Option value="edit">Edit</Option>
            <Option value="delete">Delete</Option>
          </Select>
        </div>

        <div>
          <label
            className="block mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            User
          </label>
          <Select
            style={{ width: "100%" }}
            value={filters.user}
            onChange={(value) => {
              setFilters({ ...filters, user: value });
              setCurrentPage(1);
            }}
          >
            <Option value="all">All</Option>
            {uniqueUsers.map((user) => (
              <Option key={user} value={user}>
                {user}
              </Option>
            ))}
          </Select>
        </div>

        <div>
          <label
            className="block mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Search
          </label>
          <Input
            placeholder="Enter keyword..."
            value={filters.search}
            onChange={(e) => {
              setFilters({ ...filters, search: e.target.value });
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={paginatedData}
        rowKey={(record, index) => index}
        pagination={false}
        style={{
          backgroundColor: "var(--bg-card)",
        }}
      />

      <div className="mt-4 flex justify-end">
        <Pagination
          current={currentPage}
          total={filteredData.length}
          pageSize={pageSize}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
          showTotal={(total) => `Total ${total} records`}
        />
      </div>
    </div>
  );
};

export default HistoryView;
