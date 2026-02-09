import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout, Menu, Input, Button, Avatar } from "antd";
import {
  DashboardOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  CalendarOutlined,
  HistoryOutlined,
  TeamOutlined,
  LogoutOutlined,
  SearchOutlined,
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import axios from "axios";

const { Header, Sider, Content } = Layout;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [currentUser, setCurrentUser] = useState({
    fullName: "Admin User",
    employeeId: "",
  });
  const navigate = useNavigate();

  const fetchEmployees = async () => {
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
        }));

      setEmployees(workingEmployees);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();

    const userFullName = sessionStorage.getItem("userFullName");
    const userEmployeeId = sessionStorage.getItem("userEmployeeId");

    if (userFullName) {
      setCurrentUser({
        fullName: userFullName,
        employeeId: userEmployeeId || "",
      });
    }
  }, []);

  const employeeMenuItems = employees.map((emp) => ({
    key: `/employee/${emp.employeeId}`,
    icon: <UserOutlined />,
    label: <Link to={`/employee/${emp.employeeId}`}>{emp.name}</Link>,
    className: "employee-menu-item",
  }));

  const menuItems = [
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: <Link to="/dashboard">Dashboard</Link>,
    },
    {
      key: "/kanban",
      icon: <AppstoreOutlined />,
      label: <Link to="/kanban">Kanban</Link>,
    },
    {
      key: "/list",
      icon: <UnorderedListOutlined />,
      label: <Link to="/list">Task List</Link>,
    },
    {
      key: "/calendar",
      icon: <CalendarOutlined />,
      label: <Link to="/calendar">Calendar</Link>,
    },
    {
      key: "/history",
      icon: <HistoryOutlined />,
      label: <Link to="/history">History</Link>,
    },
    {
      key: "/users",
      icon: <TeamOutlined />,
      label: <Link to="/users">Users</Link>,
    },
    ...employeeMenuItems,
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .collapsed-menu .ant-menu-item,
        .collapsed-menu .ant-menu-submenu-title {
          padding-left: 12px !important;
          justify-content: flex-start !important;
        }
        
        .collapsed-menu .ant-menu-item .anticon,
        .collapsed-menu .ant-menu-submenu-title .anticon {
          margin-right: 0 !important;
        }
        
        .employee-menu-item {
          padding-left: 48px !important;
        }
        
        .collapsed-menu .employee-menu-item {
          padding-left: 12px !important;
        }
      `}</style>
      <Layout style={{ minHeight: "100vh" }}>
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          style={{
            backgroundColor: "#ffffff",
            borderRight: "1px solid #e5e7eb",
          }}
        >
          <div
            className="logo"
            style={{
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-color)",
              fontSize: collapsed ? "18px" : "20px",
              fontWeight: "bold",
              padding: "0 16px",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            {collapsed ? "📋" : "📋 Task Manager"}
          </div>
          <Menu
            mode="inline"
            defaultSelectedKeys={["/dashboard"]}
            items={menuItems}
            style={{
              backgroundColor: "transparent",
              borderRight: "none",
            }}
            className={collapsed ? "collapsed-menu" : ""}
          />
        </Sider>

        <Layout>
          <Header
            style={{
              padding: "0 24px",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #e5e7eb",
              height: "80px",
            }}
          >
            <div className="flex items-center gap-4">
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{
                  fontSize: "16px",
                  width: 40,
                  height: 40,
                  color: "var(--accent-color)",
                }}
              />
              <Input
                placeholder="Search tasks..."
                prefix={
                  <SearchOutlined style={{ color: "var(--text-secondary)" }} />
                }
                style={{ width: 300 }}
              />
            </div>

            <div className="flex items-center gap-4">
              <div
                className="flex items-center gap-2"
                style={{
                  padding: "10px 15px",
                  background: "rgba(99, 102, 241, 0.1)",
                  borderRadius: "20px",
                  marginBottom: "10px",
                }}
              >
                <Avatar
                  icon={<UserOutlined />}
                  style={{ backgroundColor: "var(--accent-color)" }}
                />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    style={{
                      color: "var(--accent-color)",
                      fontWeight: 600,
                      fontSize: "14px",
                    }}
                  >
                    {currentUser.fullName}
                  </span>
                  {currentUser.employeeId && (
                    <span
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "12px",
                      }}
                    >
                      {currentUser.employeeId}
                    </span>
                  )}
                </div>
              </div>
              <Button
                type="text"
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                style={{ color: "var(--text-secondary)" }}
              >
                Logout
              </Button>
            </div>
          </Header>

          <Content
            style={{
              margin: "24px 16px",
              padding: 24,
              minHeight: 400,
              backgroundColor: "transparent",
              borderRadius: "8px",
            }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </>
  );
};

export default MainLayout;
