import React from "react";
import TableComponent from "./components/TableComponent";

function App() {

  const employees = [
    { ID: 1, Name: "John", Department: "IT", Salary: 50000 },
    { ID: 2, Name: "Alice", Department: "HR", Salary: 45000 },
    { ID: 3, Name: "Bob", Department: "Finance", Salary: 55000 }
  ];

  const students = [
    { ID: 101, Name: "Rahul", Course: "Computer Science", Marks: 85 },
    { ID: 102, Name: "Priya", Course: "Electronics", Marks: 90 },
    { ID: 103, Name: "Arjun", Course: "Mechanical", Marks: 78 }
  ];

  return (
    <div style={{
      backgroundColor: "#f4f6f9",
      minHeight: "100vh",
      padding: "30px"
    }}>

      <h1 style={{
        textAlign: "center",
        marginBottom: "30px",
        color: "#2c3e50",
        fontWeight: "bold"
      }}>
        📊 Employee & Student Dashboard
      </h1>

      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "30px"
      }}>
        <TableComponent title="👨‍💼 Employee List" data={employees} />
        <TableComponent title="🎓 Student List" data={students} />
      </div>

    </div>
  );
}

export default App;