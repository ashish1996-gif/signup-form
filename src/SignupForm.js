import React from "react";
import { Form } from "@formio/react";
import { ToastContainer, toast } from "react-toastify";

function SignupForm() {

  const handleSubmit = (submission) => {
    console.log(submission);

    toast.success("Registration Successful!");
  };

  const handleError = (errors) => {
    console.log(errors);

    toast.error("Please fix validation errors");
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "550px",
          borderRadius: "15px",
        }}
      >
        <h2
          className="text-center mb-4"
          style={{
            fontWeight: "bold",
          }}
        >
          User Signup Form
        </h2>

        <Form
          src="https://qekrtnsyaamjvsv.form.io/signup"

          onSubmit={handleSubmit}
          onError={handleError}
          options={{
          noAlerts: true
  }}
        />
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default SignupForm;