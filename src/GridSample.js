import React from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

const GridExample = () => {
  const rowData = [
    { name: "John", age: 28, department: "Engineering" },
    { name: "Emily", age: 25, department: "Marketing" },
  ];

  const columnDefs = [
    { field: "name" },
    { field: "age" },
    { field: "department" },
  ];

  return (
    <div
      className="ag-theme-alpine"
      style={{ height: 300, width: 600, margin: "auto", marginTop: "50px" }}
    >
      <AgGridReact rowData={rowData} columnDefs={columnDefs} />
    </div>
  );
};

export default GridExample;
