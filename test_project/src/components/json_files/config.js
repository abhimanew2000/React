const config = [
  {
    card: {
      fontSize: "16px",
      textSize: "12px",
      textInput: "14px",
      title: "Student Form",
      description: "Fill in student details",
      fields: [
        {
          id: "studentName",
          label: "Student Name",
          type: "text",
          placeholder: "Enter name",
          validators: "required|alphabetic"
        }
      ],
      buttons: [
        { type: "submit", label: "Save", style: "bg-blue-500 text-white px-4 py-2 rounded" }
      ]
    }
  },
  {
    grid1: {
      columns: 2,
      gap: "20px",
      backgroundColor: "#f9f9f9",
      padding: "10px",
      fields: [
        {
          id: "age",
          label: "Age",
          type: "number",
          placeholder: "Enter age",
          validators: "required|integer",
          min: 3,
          max: 25
        },
        {
          id: "gender",
          label: "Gender",
          type: "select",
          options: ["Male", "Female", "Other"],
          validators: "required"
        }
      ],
      buttons: [
        { type: "submit", label: "Next", style: "bg-green-500 text-white px-4 py-2 rounded" },
        { type: "reset", label: "Clear", style: "bg-gray-400 text-white px-4 py-2 rounded" }
      ]
    }
  },
  {
    grid2: {
      columns: 1,
      gap: "15px",
      backgroundColor: "#fff",
      padding: "8px",
      fields: [
        {
          id: "schoolName",
          label: "School Name",
          type: "text",
          defaultValue: "Springfield High",
          readOnly: true
        }
      ],
      buttons: [
        { type: "submit", label: "Finish", style: "bg-purple-500 text-white px-4 py-2 rounded" }
      ]
    }
  }
];
