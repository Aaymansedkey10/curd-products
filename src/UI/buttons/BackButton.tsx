import { useNavigate } from "react-router-dom"

const BackButton = () => {
    const navigate = useNavigate();
  return (
      <button
          onClick={() => navigate(-1)}
          className="py-2 px-5 bg-blue-primary text-white font-bold rounded hover:bg-blue-secondary transition-all duration-300 cursor-pointer"
      >
          Back
      </button>
  )
}

export default BackButton