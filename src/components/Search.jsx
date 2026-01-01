import Checkbox from "./Checkbox"
import Input from "./Input"

const Search = ({checked, onchecked, valuInput, setValuInput}) => {
  return (
    <div>
        <Input valuInput={valuInput} setValuInput={setValuInput}/>
        <Checkbox checked={checked} onchecked={onchecked}/>
    </div>
  )
}

export default Search