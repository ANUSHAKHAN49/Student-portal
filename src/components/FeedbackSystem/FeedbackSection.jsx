import { useState } from "react"

const Feedbacksec = ({message, onLike, liked,onDelete}) => {
  return(
    <div style={{
      background: liked ? 'pink' : 'white',
      padding: '20px',
      marginTop: '20px',
      borderRadius: '10px',
      marginBottom:'10px',
    }}>
        <h2>feedback: {message}</h2>
        <button style={styles.feedbtn} onClick={onDelete}>Delete</button>
        <button style={styles.feedbtn} onClick={onLike}>
          {liked ? 'Liked 👍' : 'Like'}
        </button>
    </div>
  );
};


const Feedback =() =>{
 
const [Comment , setComment] = useState ({
    message : "",
}) ;

const handlefeedback = (e) =>{
   setComment({...Comment , [e.target.name] : e.target.value, }) ;
   
    
   

};
const [Response,setResponse] = useState ([]);

const handleSubmit = (e) => {
 e.preventDefault();
 if (Comment.message.trim() === "" )return;
 setComment({message:''})
  
 setResponse([...Response , {...Comment , liked : false}]);

 
};
const handleLike = (index) => {
    const updatedResponse = [...Response] ;
    updatedResponse[index].liked = !updatedResponse[index].liked;
    setResponse(updatedResponse)
}
const removeTask = (index) => {
    setResponse(Response.filter((_, i) => i !== index));
  };

return(
<div>
    <form onSubmit={handleSubmit}>
        <div>
        <h1 style={{display:'flex',justifyContent:'center',}}>Feedback Form</h1>
    <input style={styles.input} type="text" name="message" placeholder="Comment" onChange={handlefeedback} value={Comment.message} />
    <button style={styles.btn} type="submit">Enter</button>
    </div>
    </form>

    {Response.map((item,index)=>
    <Feedbacksec
    key= {index}
    message ={item.message}
    liked = {item.liked}
    onLike={() => handleLike(index)}
    onDelete={()=> removeTask(index)}
    />
    )}
    
</div>

); 
 
}
const styles ={
    input:{
        padding:'20px',
        textAlign:'center',
        display:'flex',
        justifyContent:'center',
        borderRadius:'15px',
        border:'none',
        marginRight:'20px',
        background:'#947918',
        WebkitTextFillColor:'white'
    },
    btn:{
        padding:'10px',
        marginTop:'5px',
       marginLeft:'90px',
       borderRadius:'10px',
       border:'none',
    },
    feedbtn:{
        padding:'5px',
        margin:'10px',
        border:'none',
        borderRadius: '5px',
        background:'black',
        color:'white',
    }
}
export default Feedback;