import type { IProduct } from "@/types/Products"
import InfoButton from "../buttons/InfoButton";
import EditButton from "../buttons/EditButton";
import DeleteButton from "../buttons/DeleteButton";

interface IProductRowProps{
    product: IProduct;
    index: number;
    firstIndex: number;
    showToast: () => void; 

}
const ProductRow = ({ product, index, firstIndex, showToast }: IProductRowProps) => {
    
  return (
      <tr className="hover:bg-gray-50 cursor-pointer">
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="line-clamp-1">{firstIndex + index + 1}</span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-left">
              <span className="line-clamp-1 w-[10rem]">{product.title}</span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-left">
              <span className="line-clamp-1 w-[10rem]">{product.description}</span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="line-clamp-1">{product.category}</span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="font-bold mr-1">$</span>{product.price}
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-left">
              <span className="line-clamp-1">{product.brand ? product.brand : product.category}</span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b flex items-center gap-2">
              <InfoButton path={`product-details/${product.id}`} title='product' />
              <EditButton path={`edit-product/${product.id}`} />
              <DeleteButton onDelete={showToast} title="product" />
          </td>
      </tr>
  )
}

export default ProductRow
