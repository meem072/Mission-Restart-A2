const tickets = [
{
title:"Login Issues / Can't Access Account",
status:"open"
},
{
title:"Payment Failed – Card Declined",
status:"open"
},
{
title:"Unable to Download Invoice",
status:"progress"
},
{
title:"App Crash on Launch",
status:"open"
}
];

const container = document.getElementById("ticketContainer");

let progress = 0;
let resolved = 0;

tickets.forEach(ticket => {

const div = document.createElement("div");
div.className="ticket";

div.innerHTML = `
<div class="ticket-header">
<h4>${ticket.title}</h4>
<span class="status ${ticket.status}">
${ticket.status}
</span>
</div>
`;

container.appendChild(div);

if(ticket.status === "progress") progress++;

});

document.getElementById("progressCount").textContent = progress;
document.getElementById("resolvedCount").textContent = resolved;
