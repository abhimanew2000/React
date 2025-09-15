import { HoverButton,ColorButton,AnimatedButton,GradientButton } from "./buttons/ButtonComponents";
import { useState } from "react";

export const FormGrid = ({ component }) => {

  const [formValues, setFormValues] = useState({});
  const [errors, setErrors] = useState({});

  const updateValue = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field.id]: value }));
  };

  const validateField = (field, value) => {
    let error = "";
    if (field.validators?.includes("required") && (value === "" || value === undefined)) {
      error = `${field.label} is required`;
    }
    if (field.validators?.includes("alphabetic") && !/^[A-Za-z\s]*$/.test(value)) {
      error = `${field.label} must contain only letters`;
    }
    if (field.validators?.includes("integer")) {
      const num = parseInt(value, 10);
      if (isNaN(num)) error = `${field.label} must be a number`;
      if (field.min !== undefined && num < field.min) error = `${field.label} min ${field.min}`;
      if (field.max !== undefined && num > field.max) error = `${field.label} max ${field.max}`;
    }
    setErrors((prev) => ({ ...prev, [field.id]: error }));
    return error;
  };

  const handleSubmit = () => {
    let hasError = false;
    component.fields.forEach((f) => {
      const error = validateField(f, formValues[f.id]);
      if (error) hasError = true;
    });
    if (!hasError) alert(`${component.title} submitted successfully!`);
  };

  const handleApiCall = (btn) => {
    alert(`API Call triggered for ${btn.label}`);
  };

  const renderButton = (btn) => {
    const props = {
      onClick:
        btn.type === "api"
          ? () => handleApiCall(btn)
          : btn.action === "submit"
          ? handleSubmit
          : () => {},
      children: btn.label,
    };
    switch (btn.type) {
      case "hover":
        return <HoverButton key={btn.label} {...props} />;
      case "color":
        return <ColorButton key={btn.label} {...props} />;
      case "animated":
        return <AnimatedButton key={btn.label} {...props} />;
      case "gradient":
        return <GradientButton key={btn.label} {...props} />;
      default:
        return <HoverButton key={btn.label} {...props} />;
    }
  };

  return (
    <div style={component.styles} className="mb-6">
      <h2 className="font-bold mb-4">{component.title}</h2>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {component.fields.map((field) => (
          <div key={field.id} className="flex flex-col">
            <label style={field.style_label}>{field.label}</label>
            {field.type === "select" ? (
              <select
                style={field.style_control}
                value={formValues[field.id] || field.defaultValue || ""}
                onChange={(e) => !field.readOnly && updateValue(field, e.target.value)}
                disabled={field.readOnly}
              >
                <option value="">Select {field.label}</option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={formValues[field.id] || field.defaultValue || ""}
                style={field.style_control}
                onChange={(e) => !field.readOnly && updateValue(field, e.target.value)}
                readOnly={field.readOnly}
              />
            )}
            {errors[field.id] && <span className="text-red-500 text-sm">{errors[field.id]}</span>}
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-4">{component.buttons?.map(renderButton)}</div>
    </div>
  );
};