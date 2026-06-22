import { Link } from "react-router-dom";

function Students() {
  const students = [
    { id: 1, name: "Virat Kohli" },
    { id: 2, name: "Rohit Sharma" },
    { id: 3, name: "MS Dhoni" },
    { id: 4, name: "Hardik Pandya" },
    { id: 5, name: "Shubman Gill" },
    { id: 6, name: "Jasprit Bumrah" }
  ];

  return (
    <div>
      <h2>Students List</h2>

      {students.map((student) => (
        <div
          key={student.id}
          style={{
            margin: "10px 0",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px"
          }}
        >
          <Link to={`/students/${student.id}`}>
            {student.name}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Students;

