import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, Card, message } from 'antd';
import type { FormProps } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

type FieldType = {
  username?: string;
  email?: string;
  passwordHash?: string;
  remember?: boolean;
};

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
    setLoading(true);
    try {
      const response = await axios.post('https://localhost:7169/api/auth/signup', {
        username: values.username,
        email: values.email,
        passwordHash: values.passwordHash,
      });

      if (response.status === 200) {
        message.success('Signup successful! Redirecting to Sign In...');
        setTimeout(() => navigate('/signin'), 1500); // redirect after success
      }
    } catch (error: any) {
      console.error(error);
      message.error(error.response?.data?.message || 'Signup failed!');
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
        title="Sign Up"
        style={{ width: 400, borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
      >
        <Form
          name="signup"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<FieldType>
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input placeholder="Enter your username" />
          </Form.Item>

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

          <Form.Item<FieldType>
            label="Password"
            name="passwordHash"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item<FieldType> name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block style={{ borderRadius: 6 }} loading={loading}>
              Sign Up
            </Button>
          </Form.Item>
        </Form>

        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <span>Already a user? </span>
          <span
            onClick={() => navigate('/signin')}
            style={{ color: '#1890ff', cursor: 'pointer', fontWeight: 500 }}
          >
            Sign In
          </span>
        </div>
      </Card>
    </div>
  );
};

export default SignUp;
