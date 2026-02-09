import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Button, Checkbox, Card, Typography, message } from "antd";
import { UserOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import axios from "axios";

const { Title, Text } = Typography;

const Login = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);

    try {
      const response = await axios.get(
        "https://mindx-mockup-server.vercel.app/api/resources/users?apiKey=695138eafdb0c381f6e2b996",
      );

      const usersData = response.data.data?.data || [];

      const user = usersData.find((userData) => {
        let userEmail = "";
        let userPassword = "";

        if (userData.password) {
          userPassword = userData.password;
        }

        Object.keys(userData).forEach((key) => {
          if (key.toLowerCase().includes("email")) {
            const emailMatch = key.match(/email\s*:\s*(.+)/i);
            if (emailMatch) {
              userEmail = emailMatch[1].trim();
            }
          }
        });

        if (userData.email) {
          userEmail = userData.email;
        }

        const emailMatch = userEmail === values.email;
        const passwordMatch = userPassword === values.password;

        if (emailMatch && passwordMatch) {
          return true;
        }

        if (passwordMatch && userPassword && !userEmail) {
          return true;
        }

        return false;
      });

      if (user) {
        let userEmail = user.email || "";

        if (!userEmail) {
          Object.keys(user).forEach((key) => {
            if (key.toLowerCase().includes("email")) {
              const match = key.match(/email\s*:\s*(.+)/i);
              if (match) {
                userEmail = match[1].trim();
              }
            }
          });
        }

        if (!userEmail && user.fullName) {
          userEmail = user.fullName;
        }

        sessionStorage.setItem("userEmail", userEmail);
        if (user.fullName)
          sessionStorage.setItem("userFullName", user.fullName);
        if (user.employeeId)
          sessionStorage.setItem("userEmployeeId", user.employeeId);
        if (user.position)
          sessionStorage.setItem("userPosition", user.position);

        message.success("Login successful!");

        setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 300);
      } else {
        message.error("Invalid email or password!");
      }
    } catch (error) {
      console.error("Login error:", error);
      message.error("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:flex flex-col items-center justify-center space-y-6 p-8">
          <div className="relative w-full max-w-md">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full opacity-20 blur-3xl"></div>
            <div className="relative">
              <img
                src="/Image/BG left.png"
                alt="Roeder Vietnam Technical Team"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-cyan-700">
              Roeder Vietnam Technical Team
            </h2>
            <p className="text-cyan-600">
              {"Innovation • Excellence • Technology"}
            </p>
          </div>
        </div>

        <Card
          className="rounded-3xl shadow-2xl border-cyan-100"
          bordered={true}
        >
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 overflow-hidden shadow-lg">
              <img
                src="/Image/03579b1e017abfe.jpg"
                alt="Login Icon"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <Title level={2} className="!mb-0 !text-white">
                Welcome To
              </Title>
              <Title
                level={2}
                className="!mb-0 !bg-gradient-to-r !from-cyan-600 !via-blue-600 !to-teal-600"
                style={{
                  background:
                    "linear-gradient(to right, #0891b2, #2563eb, #0d9488)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Roeder Vietnam Technical Team
              </Title>
            </div>
          </div>

          <Form
            form={form}
            name="login"
            onFinish={onFinish}
            layout="vertical"
            size="large"
            requiredMark={false}
          >
            <Form.Item
              label={
                <span className="font-semibold text-gray-700">
                  Email Address
                </span>
              }
              name="email"
              rules={[
                { required: true, message: "Please input your email!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-cyan-400" />}
                placeholder="your.email@roeder.vn"
                className="rounded-xl"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="font-semibold text-gray-700">Password</span>
              }
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-cyan-400" />}
                placeholder="Enter your password"
                className="rounded-xl"
              />
            </Form.Item>

            <Form.Item>
              <div className="flex items-center justify-between">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>
                    <span className="text-sm text-gray-600">Remember me</span>
                  </Checkbox>
                </Form.Item>
                <a
                  href="#"
                  className="text-sm font-medium text-cyan-600 hover:text-cyan-700"
                >
                  Forgot password?
                </a>
              </div>
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                className="h-12 rounded-xl font-semibold text-base"
                style={{
                  background: "linear-gradient(to right, #06b6d4, #3b82f6)",
                  border: "none",
                }}
              >
                Sign In
              </Button>
            </Form.Item>

            <div className="text-center pt-4 border-t border-gray-100">
              <Text className="text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-cyan-600 hover:text-cyan-700"
                >
                  Register now
                </Link>
              </Text>
            </div>
          </Form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <Text className="text-xs text-gray-500">
              © 2026 Roeder Vietnam. All rights reserved.
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
