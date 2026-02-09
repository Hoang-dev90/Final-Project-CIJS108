import React, { useState } from "react";
import {
  Card,
  Tag,
  Avatar,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Space,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

const { TextArea } = Input;
const { Option } = Select;

const KanbanBoard = ({
  tasks = [],
  onTaskUpdate,
  onTaskDelete,
  onTaskCreate,
}) => {
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { id: "To Do", title: "To Do", color: "#ffd166" },
    { id: "In Progress", title: "In Progress", color: "#64ffda" },
    { id: "In Review", title: "In Review", color: "#9b59b6" },
    { id: "Done", title: "Done", color: "#06d6a0" },
  ];

  const priorityColors = {
    Low: "green",
    Medium: "blue",
    High: "orange",
    Urgent: "red",
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    form.setFieldsValue({
      ...task,
      dueDate: task.dueDate ? dayjs(task.dueDate) : null,
    });
    setIsModalVisible(true);
  };

  const handleCreateTask = () => {
    setSelectedTask(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      const taskData = {
        ...values,
        dueDate: values.dueDate ? values.dueDate.format("YYYY-MM-DD") : null,
        id: selectedTask?.id || `TASK${Date.now()}`,
      };

      if (selectedTask) {
        onTaskUpdate?.(taskData);
      } else {
        onTaskCreate?.(taskData);
      }

      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const handleDelete = (task) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: `Are you sure you want to delete task "${task.title}"?`,
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: () => onTaskDelete?.(task.id),
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2
          className="text-2xl font-bold"
          style={{ color: "var(--accent-color)" }}
        >
          Kanban Board
        </h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreateTask}
          style={{
            background: "var(--accent-color)",
            borderColor: "var(--accent-color)",
          }}
        >
          Create New
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((column) => (
          <div key={column.id} className="flex flex-col">
            <div
              className="p-3 rounded-t-lg font-semibold text-center"
              style={{ backgroundColor: column.color, color: "#0a192f" }}
            >
              {column.title} (
              {tasks.filter((t) => t.status === column.id).length})
            </div>
            <div
              className="flex-1 p-2 rounded-b-lg"
              style={{ backgroundColor: "var(--bg-card)", minHeight: "500px" }}
            >
              <div className="space-y-3">
                {tasks
                  .filter((task) => task.status === column.id)
                  .map((task) => (
                    <Card
                      key={task.id}
                      size="small"
                      className="cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => handleTaskClick(task)}
                      style={{ backgroundColor: "var(--bg-secondary)" }}
                      extra={
                        <Space>
                          <EditOutlined
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTaskClick(task);
                            }}
                            style={{ color: "#ffffff" }}
                          />
                          <DeleteOutlined
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(task);
                            }}
                            style={{ color: "var(--danger)" }}
                          />
                        </Space>
                      }
                    >
                      <div className="mb-2">
                        <h4
                          className="font-medium"
                          style={{ color: "#ffffff" }}
                        >
                          {task.title}
                        </h4>
                      </div>

                      <div className="mb-2">
                        <Tag color={priorityColors[task.priority]}>
                          {task.priority}
                        </Tag>
                      </div>

                      {task.assignees && task.assignees.length > 0 && (
                        <div className="mb-2">
                          <Avatar.Group maxCount={3}>
                            {task.assignees.map((assignee, idx) => (
                              <Avatar
                                key={idx}
                                icon={<UserOutlined />}
                                style={{
                                  backgroundColor: "var(--accent-color)",
                                }}
                              >
                                {assignee.substring(0, 2)}
                              </Avatar>
                            ))}
                          </Avatar.Group>
                        </div>
                      )}

                      {task.dueDate && (
                        <div
                          style={{
                            color: "#ffffff",
                            fontSize: "12px",
                          }}
                        >
                          📅 {task.dueDate}
                        </div>
                      )}
                    </Card>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        title={selectedTask ? "Edit Task" : "Create New Task"}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
        okText="Save"
        cancelText="Cancel"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: "Vui lòng nhập tiêu đề!" }]}
          >
            <Input placeholder="Nhập tên nhiệm vụ..." />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <TextArea rows={3} placeholder="Nhập mô tả..." />
          </Form.Item>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="status"
              label="Trạng thái"
              rules={[{ required: true }]}
            >
              <Select>
                <Option value="Cần làm">Cần làm</Option>
                <Option value="Đang làm">Đang làm</Option>
                <Option value="Chờ duyệt">Chờ duyệt</Option>
                <Option value="Hoàn thành">Hoàn thành</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="priority"
              label="Mức độ ưu tiên"
              rules={[{ required: true }]}
            >
              <Select>
                <Option value="Thấp">Thấp</Option>
                <Option value="Trung bình">Trung bình</Option>
                <Option value="Cao">Cao</Option>
                <Option value="Khẩn cấp">Khẩn cấp</Option>
              </Select>
            </Form.Item>
          </div>

          <Form.Item name="author" label="Phụ trách">
            <Input placeholder="Tên người phụ trách..." />
          </Form.Item>

          <Form.Item name="assignees" label="Người hỗ trợ">
            <Select mode="tags" placeholder="Thêm người hỗ trợ..."></Select>
          </Form.Item>

          <Form.Item name="tags" label="Nhãn">
            <Select mode="tags" placeholder="Thêm nhãn..."></Select>
          </Form.Item>

          <Form.Item name="dueDate" label="Hạn chót">
            <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default KanbanBoard;
