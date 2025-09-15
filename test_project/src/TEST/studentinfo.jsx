import React, { useState } from "react";
import styleConfig from "./students_file.json";
import { HoverButton } from "../components/buttons/HoverButton";
import ColorChangeButton from "../components/buttons/ColorButton";
import { ApiButton } from "../components/buttons/ApiButton";

function StudentInfo() {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const studentFields = styleConfig.fields.filter(f => f.group === "student");

  const validateField = (id, value, validators, field) => {
    let error = "";
    if (validators.includes("required") && !value) error = `${field.label} is required`;
    else if (validators.includes("alphabetic") && !/^[A-Za-z\s]*$/.test(value))
      error = `${field.label} must contain only letters`;
    else if (validators.includes("integer")) {
      const intValue = parseInt(value, 10);
      if (isNaN(intValue)) error = `${field.label} must be a valid number`;
      else if (field.min && intValue < field.min) error = `${field.label} must be at least ${field.min}`;
      else if (field.max && intValue > field.max) error = `${field.label} must not exceed ${field.max}`;
    }
    setErrors(prev => ({ ...prev, [id]: error }));
    return error;
  };

  const handleChange = (id, value, field) => {
    setFormData(prev => ({ ...prev, [id]: value }));
    if (field.validators) validateField(id, value, field.validators.split("|"), field);
  };

  const handleSubmit = () => {
    let newErrors = {};
    studentFields.forEach(field => {
      const error = validateField(field.id, formData[field.id], field.validators?.split("|") || [], field);
      if (error) newErrors[field.id] = error;
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Student Info submitted:", formData);
      alert("✅ Student Info submitted successfully!");
    } else {
      alert("❌ Please fix validation errors in Student Info.");
    }
  };

  const handleColorClick = (result) => {
    console.log("Student color button result:", result);
    if (result) {
      handleSubmit();
    }
  };

  const handleApiClick = (users) => {
    console.log("Student API data:", users);
    alert(`Fetched ${users.length} users for Student Info`);
  };

  return (
    <div className="border p-4 rounded shadow">
      <h2 className="font-bold mb-4 text-center">Student Info</h2>
      <div className="space-y-4">
        {studentFields.map(field => (
          <div key={field.id}>
            <label className="block font-medium mb-1">{field.label}</label>
            {field.type === "select" ? (
              <select
                className="border p-2 w-full rounded"
                value={formData[field.id] || ""}
                onChange={(e) => handleChange(field.id, e.target.value, field)}
              >
                <option value="">Select {field.label}</option>
                {field.options?.map((opt, idx) => (
                  <option key={idx} value={opt}>{opt}</option>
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
                onChange={(e) => handleChange(field.id, e.target.value, field)}
              />
            )}
            {errors[field.id] && <p className="text-red-500 text-sm">{errors[field.id]}</p>}
          </div>
        ))}
        
        {/* Custom Button Row - Max 3 buttons per row */}
        <div className="grid grid-cols-3 gap-2 mt-6">
          <HoverButton onClick={handleSubmit} className="text-sm py-2 px-4">
            Hover Submit
          </HoverButton>
          
          <ColorChangeButton onClick={handleColorClick} className="text-sm py-2 px-4">
            Color Submit
          </ColorChangeButton>
          
          <ApiButton onClick={handleApiClick} className="text-sm py-2 px-4">
            API Call
          </ApiButton>
        </div>
      </div>
    </div>
  );
}

export default StudentInfo;