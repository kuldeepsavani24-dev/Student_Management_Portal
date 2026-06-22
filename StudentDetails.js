import { useParams } from "react-router-dom";

function StudentDetails() {
  const { id } = useParams();

  const students = [
    {
      id: 1,
      name: "Virat Kohli",
      age: 22,
      course: "BCA",
      city: "Delhi",
      email: "virat@gmail.com"
    },
    {
      id: 2,
      name: "Rohit Sharma",
      age: 21,
      course: "BSc IT",
      city: "Mumbai",
      email: "rohit@gmail.com"
    },
    {
      id: 3,
      name: "MS Dhoni",
      age: 23,
      course: "BCom, LLB",
      city: "Ranchi",
      email: "dhoni@gmail.com"
    },
    {
      id: 4,
      name: "Hardik Pandya",
      age: 20,
      course: "BBA",
      city: "Vadodara",
      email: "hardik@gmail.com"
    },
    {
      id: 5,
      name: "Shubman Gill",
      age: 22,
      course: "B.Tech",
      city: "Chandigarh",
      email: "shubman@gmail.com"
    },
    {
      id: 6,
      name: "Jasprit Bumrah",
      age: 21,
      course: "BCA",
      city: "Ahmedabad",
      email: "bumrah@gmail.com"
    }
  ];

  const student = students.find(
    (s) => s.id === Number(id)
  );

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div>
      <h2>Student Details</h2>

      <div
        style={{
          padding: "20px",
          border: "3px solid #ddd",
          borderRadius: "10px",
          marginTop: "15px"
        }}
      >
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Age:</strong> {student.age}</p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>City:</strong> {student.city}</p>
        <p><strong>Email:</strong> {student.email}</p>
      </div>
    </div>
  );
}

export default StudentDetails;

