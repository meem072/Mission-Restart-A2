export default function Navbar() {

return(

<header className="flex justify-between items-center p-6 bg-white shadow">

<h1 className="text-xl font-bold">
CS — Ticket System
</h1>

<nav className="flex gap-6 items-center">

<a href="#">Home</a>
<a href="#">FAQ</a>
<a href="#">Categories</a>
<a href="#">Blog</a>

<button className="bg-purple-600 text-white px-4 py-2 rounded">
+ New Ticket
</button>

</nav>

</header>

)

}
