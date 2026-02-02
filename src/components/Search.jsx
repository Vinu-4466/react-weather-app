function Search({city,setCity,onSearch}){
    return(
        <div className="search">
            <input value={city} 
                   type="text"  
                   onChange={(e)=>setCity(e.target.value)}
                   placeholder="Enter city"
                   onKeyDown={(e)=>e.key === "Enter" && onSearch()}/>
            <button onClick={onSearch}>Search</button>
            </div>
        
    );
    
}
export default Search;
