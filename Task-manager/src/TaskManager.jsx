import { useState } from "react";

function TaskManager() {



    const [task,setTask]=useState([]);
    const [newTask,setNewTask]=useState([]);
    let [stat1,setStat1]=useState([]);


    // to get the input value
    // and set it to newTask state
    function inputHandler(e){
        let val=e.target.value;
        if(val.trim()!==""){
            setNewTask(val)
        }
       
    } 

   
// to add the task to the task array
// and also to set the status of the task
// to pending by default
    function addTask(){
        setTask([...task,newTask]);
        let bool=[...stat1];
        bool.push("pending");
        setStat1(bool);

        console.log(bool);
        document.querySelector("input").value="";
        alert("Task added successfully");
        setNewTask("");
    }

   
    // to delete the task from the task array
    // and also to delete the status of the task
    // from the stat1 array
     function deleteTask(index){
        let filterdData=task.filter((ele,i)=>i!==index);
        let filterdStat=stat1.filter((ele,i)=>i!==index);
        if(window.confirm("Are you sure you want to delete this task?")){
        setTask(filterdData);
        setStat1(filterdStat);
        alert("Task deleted successfully");
        }
        else{
            alert("Task not deleted");
        }
        
        
        
        
    }


    // to change the status of the task
    // from pending to completed and vice versa
    // and also to change the text decoration of the task
    function stat(i){
        if(stat1[i]==="pending"){
            let bool=[...stat1];
            bool[i]="completed";
            setStat1(bool);
            document.querySelectorAll("span")[i].style.textDecoration="line-through";
        }
        else if(stat1[i]==="completed"){
            let bool=[...stat1];
            bool[i]="pending";
            setStat1(bool);
            document.querySelectorAll("span")[i].style.textDecoration="none";
        }

    }

    return (  
        <>
        <h1>Task Manager</h1>
        <div className="container">
            <div className="inp">
                <input type="text" name="" id="" onChange={inputHandler} /><button onClick={addTask}>Add</button>

            </div>
            <div className="task">
                {task.length>0?
                    task.map((ele,i)=>{
                        return(
                            
                            <li key={i}>
                                <span>{ele}</span>
                                <button className="status" onClick={()=>{stat(i)}}>{stat1[i]}</button>

                                <button className="delete" onClick={()=>deleteTask(i)}>Delete</button>
                            </li>
                        )
                    })
                    :<h1>no task found</h1>                
                    }
            </div>
        </div>
        </>
    );
}

export default TaskManager;