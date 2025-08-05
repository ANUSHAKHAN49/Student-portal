import { useState } from 'react';
import ContactForm from './components/ContactForm/ContactForm';
import TodoApp from './components/TodoApp/TodoApp';
import UserProfileCard from './components/UserProfile/UserProfileCard';
import StudentSection from './components/StudentManagement/StudentSection';
import TaskSection from './components/TaskTracker/TaskSection';
import FeedbackSection from './components/FeedbackSystem/FeedbackSection';


function App() {
  const [activeTab, setActiveTab] = useState('');

  return (
    <div style={{margin:'0px',padding:'0px', overflowY:'none',background:'orange'}}>
      <h1 style={{background:'#1f947d',height:'50px',display:'flex',justifyContent:'center', alignItems:'center',margin:'0px', fontStyle:'italic', color:'#dab900ff',textShadow:'1px  3px 4px',fontSize:'34px'}} >STUDENT DASHBOARD</h1>
    
    <div style={{display: 'flex', background: 'cover', backgroundColor:'black' , margin:'0px',boxSizing:'borderBox',}}>
      <div style={{background:'black', display:'flex' , height:'100%' ,width: '300px' , marginTop:'10px', borderRadius:'10px' }} >
      <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px' , marginTop:'40px', flexDirection: 'column' , width: '300px', alignItems: 'center', justifyContent:'center' }}>
        <button style={styles.btn} onClick={() => setActiveTab('contact')}>📩 Contact</button> <br />
        <button style={styles.btn} onClick={() => setActiveTab('todo')}>📝 To-Do</button> <br />
        <button style={styles.btn} onClick={() => setActiveTab('profile')}>👤 Profile</button> <br />
        <button style={styles.btn} onClick={() => setActiveTab('students')}>🎓 Students</button> <br />
        <button style={styles.btn} onClick={() => setActiveTab('tasks')}>✅ Tasks</button> <br />
        <button style={styles.btn} onClick={() => setActiveTab('feedback')}>💬 Feedback</button> <br />
      </nav> </div>
     
  <div style={{ background: '#1f947d' , display:'flex',justifyContent:'center', marginLeft: '130px',  margin: '50px' , width: '800px', height:'1500'}}>
      {/* Conditional render */}
    
      {activeTab === 'contact' && <ContactForm />}
      {activeTab === 'todo' && <TodoApp />}
      {activeTab === 'profile' && <UserProfileCard />}
      {activeTab === 'counter' && <Counter />}
      {activeTab === 'students' && <StudentSection />}
      {activeTab === 'tasks' && <TaskSection />}
      {activeTab === 'feedback' && <FeedbackSection />}
      </div>
    </div>
    </div>
  );
}

const styles ={
  btn:{
   padding: '10px',
   width: '200px',
   border: 'none',
   borderRadius: '10px',
   background: '#1f947d',
   color: 'white',
   fontSize: '18px'
  
  }

}

export default App;
