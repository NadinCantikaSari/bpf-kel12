import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
    return (
        <div id="dashboard-container" className="flex flex-col gap-8">
            <PageHeader />

            {/* Grid Kartu Statistik */}
            <div id="dashboard-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Total Orders - Background Biru */}
                <div id="dashboard-orders" className="flex items-center bg-white p-6 rounded-2xl shadow-sm gap-4">
                    <div id="orders-icon" className="bg-blue-500 p-4 rounded-2xl text-white text-3xl">
                        <FaShoppingCart />
                    </div>
                    <div id="orders-info" className="flex flex-col">
                        <span id="orders-count" className="text-2xl font-bold font-poppins text-gray-900">75</span>
                        <span id="orders-text" className="text-gray-400 font-barlow font-semibold">Total Orders</span>
                    </div>
                </div>

                {/* Total Delivered - Background Hijau */}
                <div id="dashboard-delivered" className="flex items-center bg-white p-6 rounded-2xl shadow-sm gap-4">
                    <div id="delivered-icon" className="bg-hijau p-4 rounded-2xl text-white text-3xl">
                        <FaTruck />
                    </div>
                    <div id="delivered-info" className="flex flex-col">
                        <span id="delivered-count" className="text-2xl font-bold font-poppins text-gray-900">175</span>
                        <span id="delivered-text" className="text-gray-400 font-barlow font-semibold">Total Delivered</span>
                    </div>
                </div>

                {/* Total Canceled - Background Merah */}
                <div id="dashboard-canceled" className="flex items-center bg-white p-6 rounded-2xl shadow-sm gap-4">
                    <div id="canceled-icon" className="bg-merah p-4 rounded-2xl text-white text-3xl">
                        <FaBan />
                    </div>
                    <div id="canceled-info" className="flex flex-col">
                        <span id="canceled-count" className="text-2xl font-bold font-poppins text-gray-900">40</span>
                        <span id="canceled-text" className="text-gray-400 font-barlow font-semibold">Total Canceled</span>
                    </div>
                </div>

                {/* Total Revenue - Background Kuning */}
                <div id="dashboard-revenue" className="flex items-center bg-white p-6 rounded-2xl shadow-sm gap-4">
                    <div id="revenue-icon" className="bg-kuning p-4 rounded-2xl text-white text-3xl">
                        <FaDollarSign />
                    </div>
                    <div id="revenue-info" className="flex flex-col">
                        <span id="revenue-amount" className="text-2xl font-bold font-poppins text-gray-900">Rp. 128rb</span>
                        <span id="revenue-text" className="text-gray-400 font-barlow font-semibold">Total Revenue</span>
                    </div>
                </div>

            </div>
        </div>
    );
}