import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, Card, message } from 'antd';
import type { FormProps } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

type FieldType = {
  username?: string;
  email?: string;
  password?: string;
  remember?: boolean;
};

const SignIn: React.FC = () => {
  const [loading, setLoading] = useState(false);
    const navigate = useNavigate(); 
  const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
    setLoading(true);
    try {
      const response = await axios.post('https://localhost:7169/api/auth/login', {
        username: values.username,   
        email: values.email,
        PasswordHash: values.password,
      });
      if (response.status === 200) {
        message.success('Login successful!');
        localStorage.setItem('authToken', response.data.token);
        alert("signin succesful"); 
        console.log('Logged in user:', response.data.user);
        navigate("/dashboard")
      }
    } catch (error: any) {
      console.error(error);
      message.error(error.response?.data?.message || 'Login failed!');
    } finally {
      setLoading(false);
    }
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#f0f2f5',
      }}
    >
      <Card
        title="Sign In"
        style={{ width: 400, borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
      >
        <Form
          name="signin"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          {/* Username */}
          <Form.Item<FieldType>
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input placeholder="Enter your username" />
          </Form.Item>

          {/* Email */}
          <Form.Item<FieldType>
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Enter a valid email!' },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          {/* Password */}
          <Form.Item<FieldType>
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          {/* Remember Me */}
          <Form.Item<FieldType> name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block style={{ borderRadius: 6 }} loading={loading}>
              Sign In
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default SignIn;
