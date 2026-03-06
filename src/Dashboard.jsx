import {useState,useEffect} from "react"
import Navbar from "../components/Navbar"
import Stats from "../components/Stats"
import TicketList from "../components/TicketList"

export default function Dashboard(){

const [tickets,setTickets] = useState([])

useEffect(()=>{

fetch("http://localhost:5000/api/tickets")
.then(res=>res.json())
.then(data=>setTickets(data))

},[])

const updateStatus = async(id)=>{

await fetch(`http://localhost:5000/api/tickets/${id}`,{
method:"PUT"
})

const updated = tickets.map(t =>
t._id === id ? {...t,status:"resolved"} : t
)

setTickets(updated)

}

return(

<div>

<Navbar/>

<Stats tickets={tickets}/>

<TicketList
tickets={tickets}
updateStatus={updateStatus}
/>

</div>

)

}
