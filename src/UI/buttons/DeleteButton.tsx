import { Trash } from 'lucide-react'

interface IDeleteButtonProps {
    title: string;
    onDelete: () => void;
}
const DeleteButton = ({ onDelete , title } : IDeleteButtonProps) => {
    return (
        <button
            onClick={()=> onDelete()}
            title={`delete ${title}`} className="p-2 rounded-full text-sm bg-[#F87171] text-white hover:bg-red-700">
            <Trash size={15}  />
        </button>
    )
}

export default DeleteButton