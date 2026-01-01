import { Edit, Trash2, Eye } from "lucide-react";
// import { useState } from "react";
const ProductRow = ({ index, category, name, price, stocked }) => {
  // const [select, setSelect] = useState(false)
  const style = stocked ? undefined : { color: "red" };
  return (
    <>
      <tr className="hover:bg-amber-50" style={style}>
        <td>{index + 1}</td>
        <td className="font-semibold">{name}</td>
        <td>{category}</td>
        <td>{price}</td>
        <td className="flex gap-3 justify-center">
          <button className="btn btn-sm btn-circle btn-outline btn-info">
            <Eye size={18} />
          </button>
          <button className="btn btn-sm btn-circle btn-outline btn-warning">
            <Edit size={18} />
          </button>
          <button className="btn btn-sm btn-circle btn-outline btn-error">
            <Trash2 size={18} />
          </button>
        </td>
      </tr>
    </>
  );
};

export default ProductRow;
