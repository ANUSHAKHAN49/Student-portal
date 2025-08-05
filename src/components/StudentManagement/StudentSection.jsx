import { useState } from "react";

const Sturesult = ({ namestu, rollno, grade, remarks }) => {
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
          border: "6px solid black",
          background:'white',
          padding: "10px",
          margin: "10px 0",
        }}
      >
        <h3 style={{ background: "black", color: "white" ,padding:"10px"}}>Name</h3>
        <h3 style={{ background: "black", color: "white" ,padding:"10px"}}>RollNo</h3>
        <h3 style={{ background: "black", color: "white" ,padding:"10px"}}>Grade</h3>
        <h3 style={{ background: "black", color: "white" ,padding:"10px"}}>Remarks</h3>
        <p style={{padding:'10px'}}>
          <strong>{namestu}</strong>
        </p>
        <p style={{padding:'10px'}}>{rollno}</p>
        <p style={{padding:'10px'}}>{grade}</p>
        <p style={{padding:'10px'}}>{remarks}</p>
      </div>
    </div>
  );
};

const Student = () => {
  const [newStudent, setnewStudent] = useState({
    namestu: "",
    rollno: "",
    grade: "",
    remarks: "",
  });

  const [updatedResult, setUpdatedResult] = useState([]);

  const [showResult, setShowResult] = useState(true); // show/hide toggle

  const addstudent = (e) => {
    setnewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };
 
  const handleStudent = (e) => {
    e.preventDefault();
    if (!newStudent.namestu|| !newStudent.rollno || !newStudent.grade || !newStudent.remarks ){ 
    alert("please fill all fields")
   };
    setUpdatedResult([...updatedResult, newStudent]);
    setnewStudent({ namestu: "", rollno: "", grade: "", remarks: "" });
  };

  const toggle = () => {
    setShowResult(!showResult);
  };

  return (
    <div>
      <form onSubmit={handleStudent}>
        <h1 style={{marginLeft:'100px'}}>Students Management</h1>
        <input
          style={styles.input}
          name="namestu"
          type="text"
          placeholder="Name"
          onChange={addstudent}
          value={newStudent.namestu}
        />
        <input
          style={styles.input}
          name="rollno"
          type="number"
          placeholder="RollNo"
          onChange={addstudent}
          value={newStudent.rollno}
        />{" "}
        <br />
        <input
          style={styles.input}
          name="grade"
          type="text"
          placeholder="Grade"
          onChange={addstudent}
          value={newStudent.grade}
        />
        <input
          style={styles.input}
          name="remarks"
          type="text"
          placeholder="Remarks"
          onChange={addstudent}
          value={newStudent.remarks}
        />{" "}
        <br />
        <button style={styles.btn} type="submit">
          Add Student
        </button>
      </form>

      <div>
        <div style={{ display: "flex", alignItems: "center" , marginTop:'40px'}}>
          <h1>Result Form</h1>
          <button
            style={{
              marginLeft: "180px",
              padding: "10px",
              height: "50px",
              width:'80px',
              border:'none',
              borderRadius: "10px",
              background: "#000000ff",
              color: "white",
              cursor: "pointer",
            }}
            onClick={toggle}
          >
            {showResult ? "Hide" : "Show"}
          </button>
        </div>

        {showResult &&
          updatedResult.map((item, index) => (
            <Sturesult
              key={index}
              namestu={item.namestu}
              rollno={item.rollno}
              grade={item.grade}
              remarks={item.remarks}
            />
          ))}
      </div>
    </div>
  );
};

const styles = {
  input: {
    padding: "15px",
    background: "#947918",
    borderRadius: "10px",
    margin: "10px",
    height: "20px",
    width: "200px",
    marginBottom: "10px",
    color: "white",
    border:'none',
    WebkitTextFillColor:'white',
  },
  btn: {
    background: "#642006ff",
    padding: "25px",
    paddingLeft: "30px",
    borderRadius: "10px",
    marginLeft: "160px",
    height: "20px",
    width: "200px",
    color: "white",
    textAlign: "center",
    border:'none',
  },
};

export default Student;
