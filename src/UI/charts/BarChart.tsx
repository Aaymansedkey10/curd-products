import { data } from '@/data/home';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';



const Chart = () => {
    return (
        <div className="bg-white shadow-md  h-[400px] border border-gray-100 p-3 rounded mt-2">
            <h3 className="text-xl font-medium mb-1">
                Bar chart For the sales in the Year.
            </h3>
            <ResponsiveContainer width="100%" height="95%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="uv" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default Chart;
