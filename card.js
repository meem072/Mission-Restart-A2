const tickets = [
{
title:"Login Issues - Can't Access Account",
desc:"Customer unable to log in to account.",
status:"Open",
priority:"high",
id:"#1001",
agent:"John Smith",
date:"1/15/2024"
},

{
title:"Payment Failed - Card Declined",
desc:"Customer attempted to pay but card declined.",
status:"Open",
priority:"high",
id:"#1002",
agent:"Sarah Johnson",
date:"1/16/2024"
},

{
title:"Unable to Download Invoice",
desc:"Customer cannot download invoice.",
status:"In Progress",
priority:"medium",
id:"#1003",
agent:"Michael Brown",
date:"1/17/2024"
}
]

const grid = document.getElementById("ticketsGrid")

tickets.forEach(ticket => {

const card = document.createElement("div")
card.className="ticket-card"

card.innerHTML = `

<div class="ticket-header">

<h3>${ticket.title}</h3>

<span class="status ${ticket.status==="Open"?"open":"progress"}">
${ticket.status}
</span>

</div>

<p class="ticket-desc">${ticket.desc}</p>

<div class="ticket-footer">

<span class="ticket-id">${ticket.id}</span>

<span class="priority ${ticket.priority}">
${ticket.priority.toUpperCase()} PRIORITY
</span>

<span class="agent">${ticket.agent}</span>

<span class="date">${ticket.date}</span>

</div>

`

grid.appendChild(card)

})
