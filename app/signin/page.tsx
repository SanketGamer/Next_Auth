"use client"
import axios from "axios"


export default  function(){
    return <div>
        <input type="name"/>
        <input type="password" />
        <button onClick={async ()=>{
           const res=await axios.post("http://localhost:3000/api/signin",{
                username:"asd",
                password:"12345"
            })
            localStorage.setItem("token", res.data.token)
        }}>Sign in</button>
    </div>
}