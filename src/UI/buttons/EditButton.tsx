import { Edit } from 'lucide-react'
import { Link } from 'react-router-dom'

const EditButton = ({ path }: { path: string }) => {
    return (
        <Link to={path} className=" p-2 rounded-full text-sm bg-blue-primary text-white hover:bg-blue-secondary">
            <Edit size={15} />
        </Link>
    )
}

export default EditButton