
const Checkbox = ({checked, onchecked}) => {
  // console.log(checked);
  
  return (
    <>
       <input type="checkbox" className='mr-2 checkbox checkbox-secondary' value={checked} onChange={()=>onchecked(v=>!v)}/>
       <label htmlFor="checkbox">Only show products in stock</label> 
    </>
  )
}

export default Checkbox