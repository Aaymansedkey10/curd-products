import { Info } from "lucide-react"
import { Link } from "react-router-dom"

interface IInfoButtonProps{
  path: string;
  title: string;
}

const InfoButton = ({path , title} :IInfoButtonProps) => {
  return (
    <Link to={path} className=" p-2 rounded-full text-sm w-fit bg-[#26667fd9] text-white hover:bg-[#26667F]" title={`${title}-details`}>
          <Info size={15} />
      </Link>
  )
}

export default InfoButton