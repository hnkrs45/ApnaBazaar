import { Package } from "lucide-react";
import { getOrders } from "../../../../API/api";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import "./profile.css";

const Overview = () => {
    const navigate = useNavigate();

    const { data: orders = [], isLoading } = useQuery({
        queryKey: ["orders"],
        queryFn: getOrders,
        select: (res) => res?.data?.orders || []
    });

    if (isLoading) return <p className="text-gray-500 py-6 text-center">Loading recent orders...</p>;

    // Sort newest orders first (descending by createdAt) and take the 5 most recent
    const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5);

    return (
        <div className="w-full">
            <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="flex items-center gap-2 font-semibold text-lg mb-4 text-gray-800">
                    <Package size={18} /> Recent Orders
                </h3>

                <div className="space-y-4">
                    {recentOrders.length > 0 ? (
                        recentOrders.map((order, index) => (
                            <div
                                key={order?._id || order?.orderId || index}
                                onClick={() => navigate(`/orders/${order?.orderId}`)}
                                className="profile-overview-orders flex justify-between items-center p-4 bg-[#ececf0] hover:bg-[#e4e4e8] transition-colors cursor-pointer rounded-lg"
                            >
                                <div>
                                    <p className="font-semibold text-gray-800">{order?.orderId}</p>
                                    <div className="text-sm flex gap-[7px] text-gray-500 mt-1">
                                        <p>{dayjs(order?.createdAt).format("DD MMM YYYY, hh:mm A")}</p>
                                        <span>•</span>
                                        <p className="text-gray-900 font-medium">₹{order?.totalAmount}</p>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 border text-xs font-semibold rounded-full capitalize ${
                                    order?.orderStatus?.toLowerCase() === 'delivered'
                                        ? 'bg-green-100 text-green-700 border-green-200'
                                        : order?.orderStatus?.toLowerCase() === 'cancelled'
                                        ? 'bg-red-100 text-red-600 border-red-200'
                                        : 'bg-blue-50 text-blue-600 border-blue-200'
                                }`}>
                                    {order?.orderStatus || 'Processing'}
                                </span>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-gray-400 py-4 text-center">No recent orders found.</p>
                    )}
                </div>

                <button
                    onClick={() => navigate('/orders')}
                    className="w-full mt-4 py-2.5 border border-gray-200 text-sm font-semibold rounded-lg hover:bg-gray-50 transition text-gray-700"
                >
                    View All Orders
                </button>
            </div>
        </div>
    );
};

export default Overview;
