import { useState } from "react";
import React from "react";
import styleConfig from "./components/json_files/style.json";

function App() {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const validateField = (id, value, validators, field) => {
    let error = "";

    if (validators.includes("required") && !value) {
      error = `${field.label} is required`;
    } else if (
      validators.includes("alphabetic") &&
      !/^[A-Za-z\s]*$/.test(value)
    ) {
      error = `${field.label} must contain only letters`;
    } else if (validators.includes("integer")) {
      const intValue = parseInt(value, 10);
      if (isNaN(intValue)) {
        error = `${field.label} must be a valid number`;
      } else if (field.min && intValue < field.min) {
        error = `${field.label} must be at least ${field.min}`;
      } else if (field.max && intValue > field.max) {
        error = `${field.label} must not exceed ${field.max}`;
      }
    }

    setErrors((prev) => ({ ...prev, [id]: error }));
  };

  const handleChange = (id, value, field) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (field.validators) {
      validateField(id, value, field.validators.split("|"), field);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;

    styleConfig.fields.forEach((field) => {
      validateField(
        field.id,
        formData[field.id],
        field.validators?.split("|") || [],
        field
      );
      if (errors[field.id]) isValid = false;
    });

    if (isValid) {
      console.log("form submitted", formData);
      alert("✅ Form submitted successfully!");
    } else {
      alert("❌ Please fix validation errors.");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1
        className="font-bold mb-4"
        style={{ fontSize: styleConfig.titleFontSize || "20px" }}
      >
        {styleConfig.title}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {styleConfig.fields.map((field) => (
          <div key={field.id}>
            <label
              className="block font-medium mb-1"
              style={{ fontSize: field.fontSize || "14px" }}
            >
              {field.label}
            </label>

            {field.type === "select" ? (
              <select
                className="border p-2 w-full rounded"
                value={formData[field.id] || ""}
                onChange={(e) => handleChange(field.id, e.target.value, field)}
              >
                <option value="">Select {field.label}</option>
                {field.options?.map((opt, idx) => (
                  <option key={idx} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
  type={field.type}
  placeholder={field.placeholder}
  className="border p-2 w-full rounded"
  value={formData[field.id] || field.defaultValue || ""}
  min={field.min || undefined}
  max={field.max || undefined}
  maxLength={field.maxLength || undefined}
  readOnly={field.readOnly || false}
  style={{ fontSize: field.fontSize || "14px" }}
  onChange={(e) => handleChange(field.id, e.target.value, field)}
/>
            )}

            {errors[field.id] && (
              <p className="text-red-500 text-sm">{errors[field.id]}</p>
            )}
          </div>
        ))}

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
