import { X } from "lucide-react";
import { type ChangeEvent } from "react";
interface ISearchProps {
  value: string;
  handleSearch: (e: ChangeEvent<HTMLInputElement>) => void;
  handleReset : ()=> void ; 
}
const Search = ({ value , handleSearch , handleReset }: ISearchProps) => {

  return (
    <div className="relative">
      <input
        onChange={handleSearch}
        className="py-2 px-4 w-full mb-3 rounded-md border border-blue-primary bg-gray-100"
        placeholder="Search here by Title & Description..."
        value={value}
      />
      {value.length > 0 &&
        <button title="clear input value" onClick={handleReset} className="absolute right-4 top-2 border-2 border-red-500 rounded-full p-1 text-red-600 font-bold cursor-pointer">
          <X size={16}/>
        </button>
      }
    </div>
  )
}

export default Search