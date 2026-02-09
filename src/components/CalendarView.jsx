import React, { useState } from "react";
import { Calendar as AntCalendar, Badge, Card, Tabs } from "antd";

const CalendarView = ({ tasks = [] }) => {
  const [currentTab, setCurrentTab] = useState("all");

  const statusColors = {
    "To Do": "warning",
    "In Progress": "processing",
    "In Review": "default",
    Done: "success",
  };

  const filteredTasks =
    currentTab === "all"
      ? tasks
      : tasks.filter((task) => task.status === currentTab);

  const getListData = (value) => {
    const dateStr = value.format("YYYY-MM-DD");
    return filteredTasks.filter((task) => task.dueDate === dateStr);
  };

  const dateCellRender = (value) => {
    const listData = getListData(value);
    return (
      <ul
        className="events"
        style={{ listStyle: "none", padding: 0, margin: 0 }}
      >
        {listData.map((task, index) => (
          <li key={index} style={{ marginBottom: 4 }}>
            <Badge
              status={statusColors[task.status]}
              text={
                <span
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "11px",
                    display: "block",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {task.title}
                </span>
              }
            />
          </li>
        ))}
      </ul>
    );
  };

  const tabItems = [
    { key: "all", label: "All" },
    { key: "To Do", label: "To Do" },
    { key: "In Progress", label: "In Progress" },
    { key: "In Review", label: "In Review" },
    { key: "Done", label: "Done" },
  ];

  return (
    <div className="p-6">
      <h2
        className="text-2xl font-bold mb-6"
        style={{ color: "var(--accent-color)" }}
      >
        Calendar
      </h2>

      <Tabs
        activeKey={currentTab}
        items={tabItems}
        onChange={setCurrentTab}
        className="mb-4"
        centered
      />

      <Card style={{ backgroundColor: "var(--bg-card)" }}>
        <AntCalendar
          dateCellRender={dateCellRender}
          style={{
            backgroundColor: "transparent",
            color: "var(--text-primary)",
          }}
        />
      </Card>

      <Card
        className="mt-4"
        title="Legend"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <Badge status="warning" />
            <span style={{ color: "var(--text-secondary)" }}>To Do</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge status="processing" />
            <span style={{ color: "var(--text-secondary)" }}>In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge status="default" />
            <span style={{ color: "var(--text-secondary)" }}>In Review</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge status="success" />
            <span style={{ color: "var(--text-secondary)" }}>Done</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CalendarView;
