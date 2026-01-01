const Input = ({valuInput, setValuInput}) => {
  return (
    <div className="join mr-2">
      <div>
        <input className="input join-item w-full" placeholder="Search" value={valuInput} onChange={(e)=>setValuInput(e.target.value)}/>
      </div>

      <select className="select join-item w-1/3 focus:badge-secondary" defaultValue="">
        <option value="" disabled>Filter</option>
        <option value="rare">Produit Rare</option>
        <option value="all">All</option>
        <option value="no-filter">No-filter</option>
      </select>

      <div className="indicator">
        <button className="btn join-item w-2/3">Search</button>
      </div>
    </div>
  );
};

export default Input;