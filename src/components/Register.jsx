import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Select,
  message,
  Spin,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  IdcardOutlined,
  TeamOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import axios from "axios";
import "./Register.css";

const { Title, Text } = Typography;
const { Option } = Select;

const Register = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [emailError, setEmailError] = useState("");
  const [isValidatingEmail, setIsValidatingEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = async (email) => {
    if (!email) {
      setEmailError("Email is required");
      return false;
    }

    setIsValidatingEmail(true);
    setEmailError("");

    try {
      const response = await axios.get(
        "https://mindx-mockup-server.vercel.app/api/resources/users?apiKey=695138eafdb0c381f6e2b996",
      );

      console.log("API Response:", response.data);

      const usersData = response.data.data?.data || [];

      const existingUser = usersData.find((user) => user.email === email);

      if (!existingUser) {
        setEmailError(
          "Email is not registered in the system. Please contact your administrator.",
        );
        setIsValidatingEmail(false);
        return Promise.reject(
          "Email is not registered in the system. Please contact your administrator.",
        );
      }

      if (existingUser.employeeId) {
        setEmailError(
          "This email is already registered. Please login instead.",
        );
        setIsValidatingEmail(false);
        return Promise.reject(
          "This email is already registered. Please login instead.",
        );
      }

      setIsValidatingEmail(false);
      return Promise.resolve();
    } catch (error) {
      console.error("Error validating email:", error);
      setEmailError("Unable to validate email. Please try again.");
      setIsValidatingEmail(false);
      return Promise.reject("Unable to validate email. Please try again.");
    }
  };

  const onFinish = async (values) => {
    setIsSubmitting(true);

    try {
      const response = await axios.get(
        "https://mindx-mockup-server.vercel.app/api/resources/users?apiKey=695138eafdb0c381f6e2b996",
      );

      const usersData = response.data.data?.data || [];
      const existingUser = usersData.find(
        (user) => user.email === values.email,
      );

      if (!existingUser) {
        message.error(
          "Email not found in system. Please contact administrator.",
        );
        setIsSubmitting(false);
        return;
      }

      const updateData = {
        ...existingUser,
        email: values.email,
        fullName: values.fullName,
        employeeId: values.employeeId,
        position: values.position,
        password: values.password,
      };

      console.log("Updating user data:", updateData);

      const updateResponse = await axios.put(
        `https://mindx-mockup-server.vercel.app/api/resources/users/${existingUser._id}?apiKey=695138eafdb0c381f6e2b996`,
        updateData,
      );

      console.log("Registration successful:", updateResponse.data);

      message.success(
        "Registration successful! Please login with your credentials.",
      );
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      message.error("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl rounded-3xl shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-cyan-500/30">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 rounded-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 overflow-hidden shadow-lg shadow-cyan-500/50 border-2 border-cyan-400">
              <img
                src="/Image/03579b1e017abfe.jpg"
                alt="Register Icon"
                className="w-full h-full object-cover"
              />
            </div>
            <Title level={2} className="!mb-2 !text-white">
              Create Account
            </Title>
            <Text className="text-cyan-400 font-medium text-lg">
              Join Roeder Vietnam Technical Team
            </Text>
          </div>

          <Form
            form={form}
            name="register"
            onFinish={onFinish}
            layout="vertical"
            size="large"
            requiredMark={false}
            scrollToFirstError
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Form.Item
                label={
                  <span className="font-bold text-cyan-300 text-lg">
                    Full Name
                  </span>
                }
                name="fullName"
                rules={[
                  { required: true, message: "Please input your full name!" },
                ]}
              >
                <Input
                  prefix={<UserOutlined className="text-cyan-400" />}
                  placeholder="Nguyen Van A"
                  className="rounded-xl bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-400 hover:border-cyan-400 focus:border-cyan-400"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-bold text-cyan-300 text-lg">
                    Employee ID
                  </span>
                }
                name="employeeId"
                rules={[
                  { required: true, message: "Please input your employee ID!" },
                ]}
              >
                <Input
                  prefix={<IdcardOutlined className="text-cyan-400" />}
                  placeholder="RV2026001"
                  className="rounded-xl bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-400 hover:border-cyan-400 focus:border-cyan-400"
                />
              </Form.Item>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Form.Item
                label={
                  <span className="font-bold text-cyan-300 text-lg">
                    Position
                  </span>
                }
                name="position"
                rules={[
                  { required: true, message: "Please select your position!" },
                ]}
              >
                <Select
                  placeholder="Select position"
                  className="rounded-xl dark-select"
                  suffixIcon={<TeamOutlined className="text-cyan-400" />}
                  dropdownStyle={{
                    background: "#1e293b",
                    border: "1px solid #334155",
                  }}
                >
                  <Option value="Designer">Designer</Option>
                  <Option value="Draft Man">Draft Man</Option>
                  <Option value="Lazer Programer">Lazer Programer</Option>
                  <Option value="Bending Programer">Bending Programer</Option>
                  <Option value="Head of Designer">Head of Designer</Option>
                </Select>
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-bold text-cyan-300 text-lg">
                    Email Address <span className="text-red-400">*</span>
                  </span>
                }
                name="email"
                validateStatus={emailError ? "error" : ""}
                help={
                  isValidatingEmail ? (
                    <span className="text-cyan-400">
                      <LoadingOutlined className="mr-2" />
                      Validating email...
                    </span>
                  ) : (
                    emailError
                  )
                }
                rules={[
                  { required: true, message: "Please input your email!" },
                  { type: "email", message: "Please enter a valid email!" },
                  {
                    validator: (_, value) => {
                      if (value) {
                        return validateEmail(value);
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
              >
                <Input
                  prefix={<MailOutlined className="text-cyan-400" />}
                  placeholder="your.email@roeder.vn"
                  className="rounded-xl bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-400 hover:border-cyan-400 focus:border-cyan-400"
                  onChange={() => setEmailError("")}
                />
              </Form.Item>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Form.Item
                label={
                  <span className="font-bold text-cyan-300 text-lg">
                    Password
                  </span>
                }
                name="password"
                rules={[
                  { required: true, message: "Please input your password!" },
                  {
                    min: 6,
                    message: "Password must be at least 6 characters!",
                  },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined className="text-cyan-400" />}
                  placeholder="Create a strong password"
                  className="rounded-xl bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-400 hover:border-cyan-400 focus:border-cyan-400"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-bold text-cyan-300 text-lg">
                    Confirm Password
                  </span>
                }
                name="confirmPassword"
                dependencies={["password"]}
                rules={[
                  { required: true, message: "Please confirm your password!" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error("Passwords do not match!"),
                      );
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined className="text-cyan-400" />}
                  placeholder="Re-enter your password"
                  className="rounded-xl bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-400 hover:border-cyan-400 focus:border-cyan-400"
                />
              </Form.Item>
            </div>

            <Form.Item className="mt-8">
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={isSubmitting}
                disabled={isValidatingEmail}
                className="h-14 rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all"
                style={{
                  background: isSubmitting
                    ? "#475569"
                    : "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)",
                  border: "none",
                }}
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </Button>
            </Form.Item>

            <div className="text-center pt-6 border-t border-slate-600">
              <Text className="text-gray-300">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Sign in here
                </Link>
              </Text>
            </div>
          </Form>
        </div>
      </Card>
    </div>
  );
};

export default Register;
