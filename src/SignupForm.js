import React from "react";
import { Form } from "@formio/react";

function SignupForm() {
  
  return (
    <div
      style={{
        width: "500px",
        margin: "40px auto",
        border: "2px solid black",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>User Signup Form</h2>

      <Form src="https://qekrtnsyaamjvsv.form.io/signup"/>
    </div>
  );
}

export default SignupForm;