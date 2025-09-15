import React from "react";
import FormComponent from "../components/FormComponent";
import studentConfig from "../components/json_files/student.json";
import teacherConfig from "../components/json_files/teacher.json";
import staffConfig from "../components/json_files/staff.json";

const GridContainer = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Information Management System
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <FormComponent 
            config={studentConfig} 
            themeColor="blue"
            buttonType="hover"
          />
          <FormComponent 
            config={teacherConfig} 
            themeColor="green"
            buttonType="radio"
          />
          <FormComponent 
            config={staffConfig} 
            themeColor="purple"
            buttonType="api"
          />
        </div>
      </div>
    </div>
  );
};

export default GridContainer;