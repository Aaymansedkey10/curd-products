import { cardData } from "@/data/cardsHomeData";
import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import Card from "@/UI/cards/Card";
import Chart from "@/UI/charts/BarChart";
import RecentOrdersCard from "@/UI/cards/RecentOrdersCard";
import TwoLevelPieChart from "@/UI/charts/TwoLevelPieChart";
import { useEffect } from "react";
import { getAllProducts } from "@/RTK/slices/ProductsSlice";
import TopRatedCard from "@/UI/cards/TopRatedCard";

const Home = () => {
  const { orders } = useAppSelector(state => state.orders);
  const { products, localProducts } = useAppSelector(state => state.products);
  const dispatch = useAppDispatch();
  const mergedProducts = [...localProducts, ...products];
  const productsTopRated = mergedProducts.filter((pro) => pro.rating! >= 4);

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);
  return (
    <div className="home p-3">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {
          cardData.map((card, idx) => <Card key={idx} {...card} />)
        }
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Chart />
        <TwoLevelPieChart />
        <div className="bg-white shadow-md border border-gray-100  rounded mt-2">
          <div className="shadow py-1 px-3">
            <h2 className="text-xl mb-1 font-bold text-[19px] capitalize">Recent Sales</h2>
            <p className="text-muted-color text-[13px] font-semibold mb-3">You made {orders.length} sales this week.</p>
          </div>
          <div className="overflow-y-scroll px-3 py-2 lg:px-4 h-[300px] space-y-2">
            {
              orders && orders.length > 0 && orders.map((order) =>
                <RecentOrdersCard key={order?.id} {...order} />
              )
            }
          </div>
        </div>
        <div className="bg-white shadow-md border border-gray-100  rounded mt-2">
          <div className="shadow py-1 px-3">
            <h2 className="text-xl mb-1 font-bold text-[19px] capitalize">Products top rated</h2>
            <p className="text-muted-color text-[13px] font-semibold mb-3">
              this a list of top rated products.
            </p>
          </div>
          <div className="overflow-y-scroll px-3 py-2 lg:px-4 h-[300px] space-y-2">
            {
              productsTopRated && productsTopRated.length > 0 && productsTopRated.map((product) =>
                <TopRatedCard key={product?.id} product={product} />
              )
            }
          </div>
        </div>

      </div>
    </div>
  )
}

export default Home