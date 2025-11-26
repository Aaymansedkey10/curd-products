import { Outlet } from "react-router-dom";

const Products = () => {
  return (
    <div className="p-3">
      <Outlet />
    </div>
  );
}

export default Products