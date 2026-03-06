import "./App.css"

const tickets = [
{title:"Login Issues", status:"Open"},
{title:"Payment Failed", status:"Open"},
{title:"Invoice Download Error", status:"In Progress"},
]

function App(){

return(

<div>

<header className="navbar">
<h2>CS — Ticket System</h2>

<button className="newTicket">+ New Ticket</button>
</header>


<div className="stats">

<div className="card purple">
<h3>In-Progress</h3>
<h1>1</h1>
</div>

<div className="card green">
<h3>Resolved</h3>
<h1>0</h1>
</div>

</div>


<div className="layout">

<div className="tickets">

<h3>Customer Tickets</h3>

{
tickets.map((ticket,i)=>(
<div key={i} className="ticket">

<h4>{ticket.title}</h4>
<span>{ticket.status}</span>

</div>
))
}

</div>


<div className="tasks">

<h3>Task Status</h3>

<button className="complete">Complete</button>

</div>

</div>


</div>

)

}

export default App
function App(){

return <Dashboard/>

}
import Tickets from "./Tickets"
import "./style.css"

function App() {

return (

<div>

<Tickets/>

</div>

)

}
