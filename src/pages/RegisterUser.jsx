
import React, { useState } from "react";
import { Button, Checkbox, Form, Input, message, } from "antd";
import { auth, createUserWithEmailAndPassword, signOut, sendEmailVerification } from "../config/firbaseconfig";


const RegisterUser = () => {

  const [email, setEmail] = useState("");

  // Registration
  const onFinish = async (values) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );

      console.log("Registration Successful:", userCredential.user);

      // Send verification email
      await sendEmailVerification(userCredential.user);

      message.success("Registration successful! Please check your email for verification.");

    } catch (error) {
      console.log("Registration Error:", error.message);
      message.error(error.message);
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
      message.success("Logout Successful");
    } catch (error) {
      console.log("Logout Error:", error.message);
      message.error(error.message);
    }
  };

  // Forgot Password
  const verification = async () => {
    if (!email) {
      message.warning("Please enter your email first");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);

      message.success("Password reset link sent to your email!");

    } catch (error) {
      console.log("Password Reset Error:", error.message);
      message.error(error.message);
    }
  };



  return (
    <Form
      name="basic"
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      autoComplete="off"
    >

      <Form.Item
        label="Username"
        name="username"
        rules={[
          { required: true, message: "Please enter username!" }
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Please enter email!" },
          { type: "email", message: "Enter a valid email!" }
        ]}
      >
        <Input
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[
          { required: true, message: "Please enter password!" },
          { min: 6, message: "Password must be at least 6 characters!" }
        ]}
      >
        <Input.Password />
      </Form.Item>

      <Form.Item
        name="remember"
        valuePropName="checked"
        label={null}
      >
        <Checkbox>Remember me</Checkbox>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Register
        </Button>
      </Form.Item>

      <Form.Item>
        <Button danger onClick={logout}>
          Logout
        </Button>
      </Form.Item>

      <Form.Item>
        <Button onClick={verification}>
          Forgot Password
        </Button>
      </Form.Item>

    </Form>
  );
};

export default RegisterUser;


