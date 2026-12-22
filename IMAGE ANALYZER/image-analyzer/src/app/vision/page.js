"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import "./vision.css";

export default function Vision() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const formik = useFormik({
    initialValues: {
      text: "",
      img_url: "",
    },
    validationSchema: Yup.object({
      text: Yup.string().required("Text is required"),
      img_url: Yup.string()
        .url("Invalid URL")
        .required("Image URL is required"),
    }),

    onSubmit: async (values) => {
      setLoading(true);
      setError(null);
      setResponse(null);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        const data = await res.json();

        if (data.error) {
          setError(data.error);
        } else {
          setResponse(data.result);
        }
      } catch (err) {
        setError("Something went wrong");
      }

      setLoading(false);
    },
  });

  return (
    <div className="container">
      <h1 className="title">Image Analyzer</h1>

      <form onSubmit={formik.handleSubmit} className="form">
        <textarea
          name="text"
          placeholder="Describe the image..."
          {...formik.getFieldProps("text")}
          className="textarea"
        />

        <input
          name="img_url"
          placeholder="Paste image URL..."
          {...formik.getFieldProps("img_url")}
          className="input"
        />

        <button type="submit" className="button">
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </form>

      {loading && <p className="loading">⏳ Processing...</p>}

      {error && <p className="error">❌ {error}</p>}

      {response && <p className="response">✅ {response}</p>}
    </div>
  );
}