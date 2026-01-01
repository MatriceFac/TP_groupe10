const Aside = ({labelMessage, logo}) => {
  return (
    <>
    
    
      <aside className="w-2/3 border bg-transparent hover:bg-white h-auto p-3 rounded-lg m-auto flex justify-center items-center gap-2 mt-6 mb-6 cursor-pointer">
        <span className="pr-2">
          {logo}
        </span>
        <span> {labelMessage}</span>
      </aside>
    </>
  );
};

export default Aside;
