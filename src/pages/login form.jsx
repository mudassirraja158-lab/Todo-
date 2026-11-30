import UserContext from "../context/UserContext";
import { useContext, useEffect } from "react"
import { Button, Checkbox, Form, Input } from 'antd';
import { auth, signInWithEmailAndPassword, onAuthStateChanged, sendEmailVerification } from "../config/firbaseconfig"

function Login() {

    // const users = useContext(UserContext)

    // console.log("users--->", users);

    // Eceptional hendler (Error handle)

    // console.log("hi");
    // try {
    //     console.log("hello");
    // } catch (error) {
    //     console.log(error);
    // }

    // console.log("hay");


    // const students = [
    //     {
    //         id: 1,
    //         name: "noman",
    //         city: "karachi"
    //     },
    //     {
    //         id: 2,
    //         name: "asad",
    //         city: "lahore"
    //     },
    //     {
    //         id: 3,
    //         name: "aman",
    //         city: "karachi"
    //     },
    //     {
    //         id: 4,
    //         name: "Imran",
    //         city: "islamabad"
    //     },
    //     {
    //         id: 5,
    //         name: "adnan",
    //         city: "islamabad"
    //     },

    // ]


    // const result = students.filter((elem, index) => {
    //     // console.log(elem);
    //     return elem.city === "islamabad"

    // })

    // console.log(result);

    const onFinish = values => {
        console.log('Success:', values);
        signInWithEmailAndPassword(auth, values.email, values.password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                console.log("user loggedin", user)
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorMessage)
            });

    };
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {

                console.log("current user..", user)
                // ...
            } else {
                // User is signed out
                console.log("user not found!")
            }
        });
    }, [])

    const sendEmailVerify = () => {
        sendEmailVerification(auth.currentUser)
            .then(() => {
                // Email verification sent!
                console.log("email send")
            });
    }

    return (

        <div>
            <Form
                name="basic"
                style={{ maxWidth: 600 }}
                initialValues={{ remember: true }}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off"
            >

                <Form.Item
                    label="Email"
                    name="email"
                    rules={[{ required: true, message: 'Please input your email!' }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Password"
                    name="password"
                    rules={[{ required: true, message: 'Please input your password!' }]}
                >
                    <Input.Password />
                </Form.Item>

                <Form.Item name="remember" valuePropName="checked" label={null}>
                    <Checkbox>Remember me</Checkbox>
                </Form.Item>

                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item>
            </Form>

            <div>
                <button onClick={sendEmailVerify}>send email verification</button>
            </div>

        </div>
    )
}

export default Login

