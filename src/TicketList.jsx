import TicketCard from "./TicketCard"

export default function TicketList({tickets,updateStatus}){

return(

<div className="p-6">

<h2 className="text-lg font-bold mb-4">
Customer Tickets
</h2>

{tickets.map(ticket=>(

<TicketCard
key={ticket._id}
ticket={ticket}
updateStatus={updateStatus}
/>

))}

</div>

)

}

