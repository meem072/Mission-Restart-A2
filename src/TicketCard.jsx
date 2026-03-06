export default function TicketCard({ticket,updateStatus}){

return(

<div className="border rounded-lg p-4 mb-3 bg-white">

<div className="flex justify-between">

<h4 className="font-semibold">
{ticket.title}
</h4>

<span className="text-sm">
{ticket.status}
</span>

</div>

<p className="text-gray-500 text-sm mt-2">
{ticket.description}
</p>

<button
onClick={()=>updateStatus(ticket._id)}
className="mt-3 bg-green-600 text-white px-3 py-1 rounded"
>
Resolve
</button>

</div>

)

}

function TicketCard({ticket}) {

return (

<div className="ticket-card">

<div className="ticket-header">

<h3>{ticket.title}</h3>

<span className={`status ${ticket.status==="Open" ? "open":"progress"}`}>
{ticket.status}
</span>

</div>

<p className="ticket-desc">
{ticket.desc}
</p>

<div className="ticket-footer">

<span className="ticket-id">
{ticket.id}
</span>

<span className={`priority ${ticket.priority}`}>
{ticket.priority.toUpperCase()} PRIORITY
</span>

<span className="agent">
{ticket.agent}
</span>

<span className="date">
{ticket.date}
</span>

</div>

</div>

)

}


