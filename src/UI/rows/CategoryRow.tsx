import DeleteButton from "../buttons/DeleteButton";
import InfoButton from "../buttons/InfoButton";

interface ICategoryRowProps{
    category: string;
    index: number;
    showToast: () => void;
}
const CategoryRow = ({category ,  index , showToast}:ICategoryRowProps) => {
  return (
      <tr className="hover:bg-gray-50">
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span>{ index + 1}</span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="line-clamp-1">{category}</span>
          </td>
          <td
              className="px-2 py-1 md:px-4 md:py-2 border-b text-center flex
                                 items-center justify-center gap-2">
              <InfoButton path={`category-details/${category}`} title='category' />
              <DeleteButton onDelete={showToast} title="category" />
          </td>
      </tr>
  )
}

export default CategoryRow
