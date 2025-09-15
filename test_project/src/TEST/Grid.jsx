import React from "react";
import StudentInfo from "./StudentInfo";
import TeacherInfo from "./TeacherInfo";
import StaffInfo from "./StaffInfo";

function Grid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StudentInfo />
      <TeacherInfo />
      <StaffInfo />
          
    </div>
    
  );
}

export default Grid;