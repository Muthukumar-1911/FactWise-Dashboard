import React, { useState, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import employees from "../data/employees.json"
import "../CSS/employee.css"
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

const EmployeeGrid = () => {
  const [rowData, setRowData] = useState([]);
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    setColumns([
    { headerName: "Name", valueGetter: (p) => `${p.data.firstName} ${p.data.lastName}`, sortable: true, filter: true },
    { headerName: "Department", field: "department", sortable: true, filter: true },
    { headerName: "Position", field: "position", sortable: true, filter: true },
    { headerName: "Salary", field: "salary", sortable: true, filter: "agNumberColumnFilter" },
    { headerName: "Location", field: "location", sortable: true, filter: true },
    { headerName: "Performance", field: "performanceRating", sortable: true },
    { headerName: "Active", field: "isActive", cellRenderer: (p) => (p.value ? <div className="text-green">Active</div> : <div className="text-red">DeActive</div>) },
    ]);
    setRowData(employees?.employees);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <div
        className="ag-theme-alpine"
        style={{
          height: 400,
          width: "100%",
          marginTop: 10,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <AgGridReact
          rowData={rowData}
          columnDefs={columns}
          pagination={true}
          paginationPageSize={5}
        />
      </div>
    </div>
  );
};

export default EmployeeGrid;
