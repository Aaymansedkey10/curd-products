import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

const AddButton = ({path} : {path: string}) => {
  return (
      <Link
          to={path}
          className="fixed bottom-6 right-6 bg-blue-secondary font-bold text-white p-4 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
      >
          <Plus size={15} />
      </Link>
  )
}

export default AddButton