function TicketFilter({setFilter}) {

return (

<div className="filters">

<button onClick={()=>setFilter("All")}>
All
</button>

<button onClick={()=>setFilter("Open")}>
Open
</button>

<button onClick={()=>setFilter("In Progress")}>
In Progress
</button>

</div>

)

}

export default TicketFilter
