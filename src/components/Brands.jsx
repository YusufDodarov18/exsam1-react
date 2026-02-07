import { carBrands } from "./brandCar";

const Brands=()=>{
  return (
     <div className="max-w-6xl mx-auto px-4">
       <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 py-6">
           {carBrands.map((el) => (
             <div key={el.name} className="flex items-center gap-2 bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition">
                 <img src={el.logo} alt={el.name} className="w-8 h-8 object-contain"/>
                 <span className="text-sm font-medium">{el.name}</span>
             </div>
           ))}
       </div>
     </div>
  );
};

export default Brands;
