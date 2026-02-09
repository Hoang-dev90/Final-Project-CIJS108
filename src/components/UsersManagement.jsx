import React, { useState, useEffect } from "react";
import {
  Table,
  Tag,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Space,
  message,
  Spin,
  Tooltip,
  Tabs,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
  UserDeleteOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import axios from "axios";

const { Option } = Select;

const UsersManagement = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [apiUsers, setApiUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("active");

  const positionColors = {
    Designer: "#3357ff",
    "Draft Man": "#33ff57",
    "Lazer Programer": "#ff5733",
    "Bending Programer": "#f5ff33",
    "Head of Designer": "#ff33f5",
  };

  const positionTagColors = {
    Designer: "blue",
    "Draft Man": "green",
    "Lazer Programer": "red",
    "Bending Programer": "gold",
    "Head of Designer": "purple",
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://mindx-mockup-server.vercel.app/api/resources/users?apiKey=695138eafdb0c381f6e2b996",
      );

      const usersData = response.data.data?.data || [];

      const transformedUsers = usersData.map((user, index) => {
        let email = user.email;

        if (!email) {
          const emailKey = Object.keys(user).find((key) =>
            key.toLowerCase().includes("email"),
          );
          if (emailKey && emailKey !== "email") {
            email = user[emailKey];

            if (typeof email === "string") {
              email = email.replace(/email\s*:\s*/i, "").trim();

              if (!email.includes("@") && email.includes("gmail.com")) {
                email = email.replace("gmail.com", "@gmail.com");
              }
            }
          }
        }

        return {
          id: user.employeeId || email || `User${index + 1}`,
          employeeId: user.employeeId,
          name: user.fullName || user.name || "Not Set",
          position: user.position,
          email: email,
          avatarColor: positionColors[user.position] || "#6366f1",
          permission: user.permission || "View Only",
          registered: !!(user.employeeId && user.position),
          workStatus: user.workStatus || "Active",
          _apiId: user._id,
        };
      });

      setApiUsers(transformedUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
      message.error("Failed to load users from API");
    } finally {
      setLoading(false);
    }
  };

  const allUsers = apiUsers;

  const permissionColors = {
    "Full Access": "success",
    Edit: "processing",
    "View Only": "default",
    "No Permission": "warning",
  };

  const columns = [
    {
      title: "Status",
      dataIndex: "registered",
      key: "registered",
      width: 120,
      render: (registered) => (
        <Tag color={registered ? "success" : "warning"}>
          {registered ? "Registered" : "Pending"}
        </Tag>
      ),
    },
    {
      title: "Employee ID",
      dataIndex: "employeeId",
      key: "employeeId",
      width: 150,
      render: (text) => (
        <span style={{ color: "var(--text-secondary)", fontWeight: "bold" }}>
          {text || "-"}
        </span>
      ),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      width: 250,
      render: (text, record) => (
        <Space>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              backgroundColor: record.avatarColor || "var(--accent-color)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: "bold",
            }}
          >
            {text ? text.substring(0, 2).toUpperCase() : "??"}
          </div>
          <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
            {text}
          </span>
        </Space>
      ),
    },
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
      width: 130,
      render: (position) => (
        <Tag color={positionTagColors[position] || "default"}>
          {position || "Not Assigned"}
        </Tag>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 200,
      render: (text) => (
        <span style={{ color: "var(--text-secondary)" }}>{text || "-"}</span>
      ),
    },
    {
      title: "Work Status",
      dataIndex: "workStatus",
      key: "workStatus",
      width: 150,
      render: (status) => (
        <Tag color={status === "Active" ? "green" : "red"}>
          {status === "Active" ? "Working" : "Resigned"}
        </Tag>
      ),
    },
    {
      title: "Permission",
      dataIndex: "permission",
      key: "permission",
      width: 120,
      render: (permission) => (
        <Tag color={permissionColors[permission] || "default"}>
          {permission || "No Permission"}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "action",
      width: 200,
      render: (_, record) => (
        <Space size="small">
          <Tooltip
            title={
              !record.registered
                ? "User must complete registration first"
                : "Edit user"
            }
          >
            <Button
              type="link"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
              disabled={!record.registered}
            />
          </Tooltip>
          <Tooltip
            title={
              record.workStatus === "Active"
                ? "Mark as resigned"
                : "Mark as working"
            }
          >
            <Button
              type="link"
              icon={
                record.workStatus === "Active" ? (
                  <UserDeleteOutlined />
                ) : (
                  <UserAddOutlined />
                )
              }
              onClick={() => handleToggleWorkStatus(record)}
              style={{
                color: record.workStatus === "Active" ? "#ff4d4f" : "#52c41a",
              }}
            />
          </Tooltip>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          />
        </Space>
      ),
    },
  ];

  const handleEdit = (user) => {
    setSelectedUser(user);
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  const handleToggleWorkStatus = async (user) => {
    const newStatus = user.workStatus === "Active" ? "Inactive" : "Active";
    const statusText = newStatus === "Inactive" ? "resigned" : "working";

    Modal.confirm({
      title: "Confirm Status Change",
      content: `Are you sure you want to mark "${user.name || user.email}" as ${statusText}?`,
      okText: "Confirm",
      cancelText: "Cancel",
      onOk: async () => {
        setLoading(true);
        try {
          await axios.put(
            `https://mindx-mockup-server.vercel.app/api/resources/users/${user._apiId}?apiKey=695138eafdb0c381f6e2b996`,
            {
              ...user,
              workStatus: newStatus,
            },
          );
          message.success(
            `Status changed to ${statusText === "resigned" ? "resigned" : "working"}!`,
          );
          await fetchUsers();
        } catch (error) {
          console.error("Error updating work status:", error);
          message.error("Failed to update status. Please try again.");
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const handleDelete = async (user) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: `Are you sure you want to delete user "${user.name || user.email}"?`,
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        setLoading(true);
        try {
          await axios.delete(
            `https://mindx-mockup-server.vercel.app/api/resources/users/${user._apiId}?apiKey=695138eafdb0c381f6e2b996`,
          );
          message.success("User deleted successfully!");
          await fetchUsers();
        } catch (error) {
          console.error("Error deleting user:", error);
          message.error("Failed to delete user. Please try again.");
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const handleCreateNew = () => {
    setSelectedUser(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();

      if (selectedUser?._apiId) {
        setLoading(true);
        try {
          const updatePayload = {
            fullName: values.name,
            employeeId: values.employeeId,
            position: values.position,
            email: values.email,
            permission: values.permission,
          };

          await axios.put(
            `https://mindx-mockup-server.vercel.app/api/resources/users/${selectedUser._apiId}?apiKey=695138eafdb0c381f6e2b996`,
            updatePayload,
          );

          message.success("User updated successfully!");
          await fetchUsers();
        } catch (error) {
          console.error("Error updating user:", error);
          message.error("Failed to update user. Please try again.");
          setLoading(false);
          return;
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(true);
        try {
          const newUserPayload = {
            email: values.email,
            fullName: values.name,
            permission: values.permission,
            workStatus: "Active",
          };

          await axios.post(
            "https://mindx-mockup-server.vercel.app/api/resources/users?apiKey=695138eafdb0c381f6e2b996",
            newUserPayload,
          );

          message.success("User created successfully!");
          await fetchUsers();
        } catch (error) {
          console.error("Error creating user:", error);
          message.error("Failed to create user. Please try again.");
          setLoading(false);
          return;
        } finally {
          setLoading(false);
        }
      }

      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error("Validation error:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2
          className="text-2xl font-bold"
          style={{ color: "var(--accent-color)" }}
        >
          User Management
        </h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreateNew}
          style={{
            background: "var(--accent-color)",
            borderColor: "var(--accent-color)",
          }}
        >
          Add User
        </Button>
      </div>

      <Spin spinning={loading}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: "active",
              label: "Working",
              children: (
                <Table
                  columns={columns}
                  dataSource={allUsers.filter(
                    (user) => user.workStatus === "Active",
                  )}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  style={{
                    backgroundColor: "var(--bg-card)",
                  }}
                />
              ),
            },
            {
              key: "inactive",
              label: "Resigned",
              children: (
                <Table
                  columns={columns}
                  dataSource={allUsers.filter(
                    (user) => user.workStatus === "Inactive",
                  )}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  style={{
                    backgroundColor: "var(--bg-card)",
                  }}
                />
              ),
            },
          ]}
        />
      </Spin>

      <Modal
        title={
          <Space>
            <UserOutlined />
            {selectedUser ? "Edit User" : "Add New User"}
          </Space>
        }
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }}
        width={500}
        okText="Save"
        cancelText="Cancel"
      >
        <Form form={form} layout="vertical">
          {selectedUser && (
            <>
              <Form.Item
                name="employeeId"
                label="Employee ID"
                rules={[
                  { required: true, message: "Please enter employee ID!" },
                ]}
              >
                <Input placeholder="Enter employee ID (e.g., RV2026001)..." />
              </Form.Item>

              <Form.Item
                name="position"
                label="Position"
                rules={[{ required: true, message: "Please select position!" }]}
              >
                <Select placeholder="Select position">
                  <Option value="Designer">Designer</Option>
                  <Option value="Draft Man">Draft Man</Option>
                  <Option value="Lazer Programer">Lazer Programer</Option>
                  <Option value="Bending Programer">Bending Programer</Option>
                  <Option value="Head of Designer">Head of Designer</Option>
                </Select>
              </Form.Item>
            </>
          )}

          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: "Please enter full name!" }]}
          >
            <Input placeholder="Enter full name..." />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please enter email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input placeholder="Enter email address..." />
          </Form.Item>

          <Form.Item
            name="permission"
            label="Permission"
            rules={[{ required: true, message: "Please select permission!" }]}
          >
            <Select placeholder="Select permission">
              <Option value="Full Access">Full Access</Option>
              <Option value="Edit">Edit</Option>
              <Option value="View Only">View Only</Option>
              <Option value="No Permission">No Permission</Option>
            </Select>
          </Form.Item>

          {!selectedUser && (
            <div className="text-sm text-gray-500 mt-2">
              <strong>Note:</strong> New user will be created in the system.
            </div>
          )}
          {selectedUser && (
            <div className="text-sm text-gray-500 mt-2">
              <strong>Note:</strong> Avatar color is automatically assigned
              based on position.
            </div>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default UsersManagement;
