function SearchBar({setSearch}) {

return (

<input
type="text"
placeholder="Search tickets..."
className="search-bar"
onChange={(e)=>setSearch(e.target.value)}
/>

)

}

export default SearchBar
