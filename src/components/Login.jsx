import { ErrorMessage, Field, Form, Formik } from "formik"
import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import * as Yup from "yup";

const Login = () => {

    const [captcha, setCaptcha] = useState(null)

    const submitHandler = (values) => {
        if (!captcha) {
            alert('Check recaptcha');
        }
        console.log(values)
    }

    const initialValues = {
        email: "",
        password: ""
    };

    const validationSchema = Yup.object({
        email: Yup.string()
            .email("Invalid Email")
            .required("Email is required"),

        password: Yup.string()
            .required("Password is required")
    });


    return (
        <>

            <h2>Login Form</h2>
            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={submitHandler}>
                <Form>
                    <div>
                        <Field
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                        />
                        <ErrorMessage
                            name="email"
                            component="p"
                            className="error" />
                    </div>
                    <div>
                        <Field
                            type="password"
                            name="password"
                            placeholder="Enter password"

                        />
                        <ErrorMessage
                            name="password"
                            component="p"
                            className="error" />
                    </div>
                    <div>
                        <ReCAPTCHA sitekey="" onChange={(token) => setCaptcha(token)} />

                    </div>
                    <button type="submit">
                        Submit
                    </button>
                </Form>
            </Formik>
        </>
    )
}
export default Login