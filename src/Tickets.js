const mongoose = require("mongoose")

const TicketSchema = new mongoose.Schema({

title:String,
description:String,
status:{
type:String,
default:"open"
}

})

module.exports = mongoose.model("Ticket",TicketSchema)



const router = require("express").Router()
const Ticket = require("../models/Ticket")

router.get("/",async(req,res)=>{

const tickets = await Ticket.find()
res.json(tickets)

})

router.post("/",async(req,res)=>{

const ticket = new Ticket(req.body)
await ticket.save()

res.json(ticket)

})

router.put("/:id",async(req,res)=>{

const ticket = await Ticket.findByIdAndUpdate(
req.params.id,
{status:"resolved"},
{new:true}
)

res.json(ticket)

})

module.exports = router

import TicketCard from "./TicketCard"

const tickets = [

{
title:"Login Issues - Can't Access Account",
desc:"Customer unable to login to their account.",
status:"Open",
priority:"high",
id:"#1001",
agent:"John Smith",
date:"1/15/2024"
},

{
title:"Payment Failed - Card Declined",
desc:"Customer payment failing.",
status:"Open",
priority:"high",
id:"#1002",
agent:"Sarah Johnson",
date:"1/16/2024"
},

{
title:"Unable to Download Invoice",
desc:"Invoice download not working.",
status:"In Progress",
priority:"medium",
id:"#1003",
agent:"Michael Brown",
date:"1/17/2024"
}

]

function Tickets(){

return (

<section className="tickets-section">

<h2>Customer Tickets</h2>

<div className="tickets-grid">

{tickets.map((ticket,index)=>(
<TicketCard key={index} ticket={ticket}/>
))}

</div>

</section>

)

}

export default Tickets

