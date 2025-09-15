import React, { useState, useEffect } from "react";
import appConfig from "./TEST/test.json";


// ----------- BUTTONS -----------
import { ColorButton,HoverButton,AnimatedButton,GradientButton } from "./components/buttons/ButtonComponents";


// ----------- FORM GRID -----------
import { FormGrid } from "./components/FormGrid";


// ----------- TABLE COMPONENT WITH API -----------


// Main Table Component

import { TableComponent } from "./components/TableComponent";

// ----------- CARD COMPONENT -----------

import { CardComponent } from "./components/CardComponent";

// ----------- GENERIC COMPONENT RENDERER -----------

const FormComponent = ({ component }) => {
  switch (component.type) {
    case "grid":
      return <FormGrid component={component} />;
    case "table":
      return <TableComponent component={component} />;
    case "card":
      return <CardComponent component={component} />;
    default:
      return <div>Unsupported component type: {component.type}</div>;
  }
};

// ----------- APP -----------

const App = () => {
  const activeComponents = appConfig.components;
  console.log(activeComponents,"active comp")

  if (!activeComponents || activeComponents.length === 0) {
    return <div className="text-center text-gray-500 p-8">No data available</div>;
  }

  // Separate grids and other components
  const gridComponents = activeComponents.filter(comp => comp.type === "grid");
  const otherComponents = activeComponents.filter(comp => comp.type !== "grid");

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">{appConfig.pageTitle}</h1>
      
      {/* First row: First 2 grids side by side */}
      {gridComponents.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {gridComponents.slice(0, 2).map((comp) => (
            <FormComponent key={comp.id} component={comp} />
          ))}
        </div>
      )}

      {/* Second row: Third grid (if exists) takes full width */}
      {gridComponents.length > 2 && (
        <div className="mb-6">
          <FormComponent key={gridComponents[2].id} component={gridComponents[2]} />
        </div>
      )}

      {/* Table and other components take full width */}
      {otherComponents.map((comp) => (
        <FormComponent key={comp.id} component={comp} />
      ))}
    </div>
  );
};

export default App;