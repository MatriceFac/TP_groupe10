import ProductCategory from "./ProductCategory";
import ProductRow from "./ProductRow";

const ProductTable = ({ product }) => {
    const row = [];
    let lastCategory = null;

        {
    product.map((prod, index)=>{
    if (lastCategory == prod.category){
         row.push(<ProductCategory key={prod.category}/>);

    }
    lastCategory = prod.category;

         row.push(<ProductRow key={index} stocked={prod.stocked} index={index} category={prod.category}  name={prod.name} price={prod.price} />)
})
        }

  return (
    <>

      
      <table className="table w-[60%] bg-white shadow-xl rounded-2xl p-2">
        {/* Head */}
        <thead className="bg-amber-500 text-white">
          <tr>
            <th>#</th>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Prix (Fcfa)</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
            {row}
        </tbody>
      </table>

    </>
  );
}
export default ProductTable;
