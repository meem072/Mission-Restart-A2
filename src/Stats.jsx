export default function Stats({tickets}){

const progress = tickets.filter(t=>t.status==="progress").length
const resolved = tickets.filter(t=>t.status==="resolved").length

return(

<div className="grid md:grid-cols-2 gap-6 p-6">

<div className="bg-purple-500 text-white p-10 rounded-xl text-center">

<h3>In Progress</h3>
<h1 className="text-3xl font-bold">{progress}</h1>

</div>

<div className="bg-green-500 text-white p-10 rounded-xl text-center">

<h3>Resolved</h3>
<h1 className="text-3xl font-bold">{resolved}</h1>

</div>

</div>

)

}
