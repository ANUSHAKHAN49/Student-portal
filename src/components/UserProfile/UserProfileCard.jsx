import { useState } from "react";

const ProfileCard = ({ name, gender, age, image }) => {
  return (
    <div style={{ border: "10px solid blue", margin: "20px", padding: "10px", paddingLeft:'280px', background:'white' }}>
      <img
        src={image}
        alt="Profile"
        style={{ width: "150px", height: "150px", objectFit: "cover" ,borderRadius:"100%", display:'flex',justifyContent:'center' , }}
      />
      <h3>Name: {name}</h3>
      <h3>Gender: {gender}</h3>
      <h3>Age: {age}</h3>
    </div>
  );
};

const UserProfileForm = () => {
  const [profile, setProfile] = useState({
    name: "",
    gender: "",
    age: "",
    image: "",
  });

  const [allProfiles, setAllProfiles] = useState([]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfile({ ...profile, image: imageURL });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!profile.name || !profile.gender || !profile.age || !profile.image) {
      alert("Please fill all fields including image");
      return;
    }

    setAllProfiles([...allProfiles, { ...profile }]);
    setProfile({ name: "", gender: "", age: "", image: "" });
  };

  return (
    <div style={{marginLeft:'20px'}}>
        <h1 style={{marginLeft:'220px'}}>Student Profile Card</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          placeholder="Name"
          value={profile.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="gender"
          type="text"
          placeholder="Gender"
          value={profile.gender}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="age"
          type="number"
          placeholder="Age"
          value={profile.age}
          onChange={handleChange}
          style={styles.input}
        />
        <input style={styles.input}  type="file" accept="image/*" onChange={handleImageChange} />
        <button style={styles.btn}  type="submit">Submit</button>
      </form>

      {/* Display all profiles */}
      {allProfiles.map((item, index) => (
        <ProfileCard
          key={index}
          name={item.name}
          gender={item.gender}
          age={item.age}
          image={item.image}
        />
      ))}
    </div>
  );
};
const styles ={
    input:{
    padding: "15px",
    background: "#947918",
    border:'none',
    borderRadius: "10px",
    margin: "10px",
    height: "20px",
    width: "200px",
    marginBottom: "10px",
    color: 'black',
    
    WebkitTextFillColor:'white',
  },
    btn:{
        padding :'10px',
        border:'none',
        background:'smokewhite',
        borderRadius:'10px',
        marginLeft:'50px',
        width:'80px',
    fontSize: '15px'    }
}

export default UserProfileForm;
