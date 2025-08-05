import { useState } from "react"
const Infocard = ({name, Email , message}) => {
 return(
    <div style={{background:'black',color:'white', padding:'15px',borderRadius:'10px',marginBottom:'20px'
    }}>
    <h3>Name: {name} </h3>
    <h3> Email : {Email} </h3>
    <h3> Problem : {message}</h3>
    </div>
 )
};
const ContactForm  = () => {
    const [Number,setNumber] = useState ({
        name : "" ,
        Email : "" ,
        message : "" ,
    });

const handleChange = (e) => {
setNumber({...Number,[e.target.name]:e.target.value})
 };
const [Info , setInfo] = useState ([]);
 const handleSubmit = (e) => {
     e.preventDefault();
   if (!Number.name || !Number.Email || !Number.message){ 
    alert("please fill all fields")
   };
   //reset form
  setNumber({name : "" ,Email : "" ,message: ""});

  setInfo([...Info,{...Number}]);
}   
   return(
<div> 
    <form onSubmit={handleSubmit}>
   <div style={{marginBottom:'20px'}}>
    <h1 style={{marginLeft:'40px'}}>Contact Us</h1>
    <input style={styles.input} name="name"  type="text" placeholder="Name" value={Number.name} onChange={handleChange}  />
    <input style={styles.input} name="Email" type="text" placeholder="Email" value={Number.Email} onChange={handleChange} />  
    <input style={styles.input} name="message" type="text" placeholder="message" value={Number.message} onChange={handleChange} /> 
    <button style={styles.btn} type="submit">Enter</button>
   </div></form>
     {Info.map((item,index) =>
     <Infocard
    key = {index}
    name = {item.name}
    Email={item.Email}
    message={item.message}
    />


    )}
</div>



   );

}  

const styles ={
    input:{
        padding: '15px',
        background: '#947918' ,
        display: 'flex',
        height: '20px',
        width: '200px',
        border:'none',
        marginBottom: '10px',
        borderRadius:'10px',
        WebkitTextFillColor:'white',

    },
    
    btn:{
        padding:'10px',
        borderRadius:'10px',
        width:'70px',
        height:'50px',
        marginLeft:'80px',
        marginBotton:'20px',
        background:'white',
        border:'none',
    }
}
export default ContactForm;