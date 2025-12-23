import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";

const SimpleFormikForm = () => {
  return (
    <Formik
      initialValues={{
        nama: "",
        email: "",
        password: "",
      }}
      validate={(values) => {
        const errors = {};

        // Validasi Nama
        if (!values.nama) {
          errors.nama = "Nama tidak boleh kosong";
        } else if (values.nama.length < 5) {
          errors.nama = "Nama minimal 5 huruf";
        } else if (values.nama.length > 12) {
          errors.nama = "Nama maksimal 12 huruf";
        }

        // Validasi Email
        if (!values.email) {
          errors.email = "Email tidak boleh kosong";
        }

        // Validasi Password
        if (!values.password) {
          errors.password = "Password tidak boleh kosong";
        } else if (values.password.length < 6) {
          errors.password = "Password minimal 6 huruf";
        }

        return errors;
      }}
      onSubmit={(values) => {
        alert("Form berhasil dikirim!");
        console.log(values);
      }}
    >
      <Form>
        <div>
          <label>Nama</label>
          <br />
          <Field type="text" name="nama" />
          <div style={{ color: "red" }}>
            <ErrorMessage name="nama" />
          </div>
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />
          <Field type="email" name="email" />
          <div style={{ color: "red" }}>
            <ErrorMessage name="email" />
          </div>
        </div>

        <br />

        <div>
          <label>Password</label>
          <br />
          <Field type="password" name="password" />
          <div style={{ color: "red" }}>
            <ErrorMessage name="password" />
          </div>
        </div>

        <br />

        <button type="submit">Submit</button>
      </Form>
    </Formik>
  );
};

export default SimpleFormikForm;
