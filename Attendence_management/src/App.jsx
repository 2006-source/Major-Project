
import React, { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");
  const [reason, setReason] = useState("");

  const login = () => {
    if (name.trim() !== "") {
      localStorage.setItem("student", name);
      window.location.reload();
    }
  };

  const markAttendance = () => {
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    attendance.push({ name, date, status });
    localStorage.setItem("attendance", JSON.stringify(attendance));
    alert("Attendance marked successfully");
  };

  const applyLeave = () => {
    const leave = JSON.parse(localStorage.getItem("leave")) || [];
    leave.push({ name, reason, status: "Pending" });
    localStorage.setItem("leave", JSON.stringify(leave));
    alert("Leave applied successfully");
  };

  const logout = () => {
    localStorage.removeItem("student");
    window.location.reload();
  };

  if (!localStorage.getItem("student")) {
    return (
      <div className="card">
        <h2>Student Login</h2>
        <input
          type="text"
          placeholder="Enter student name"
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Welcome {localStorage.getItem("student")}</h2>

      <div className="card">
        <h3>Mark Attendance</h3>
        <input type="date" onChange={(e) => setDate(e.target.value)} />
        <select onChange={(e) => setStatus(e.target.value)}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button onClick={markAttendance}>Submit</button>
      </div>

      <div className="card">
        <h3>Apply Leave</h3>
        <textarea
          placeholder="Enter reason"
          onChange={(e) => setReason(e.target.value)}
        ></textarea>
        <button onClick={applyLeave}>Apply</button>
      </div>

      <button className="logout" onClick={logout}>Logout</button>
    </div>
  );
};

export default App;
