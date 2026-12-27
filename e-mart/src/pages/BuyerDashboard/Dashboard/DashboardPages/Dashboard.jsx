const orderStats = [
  {
    id: 1,
    title: "Total Orders",
    value: 12,
    icon: "bi bi-bag",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-100",
    change: 2,
    changeText: "more than last month",
    trend: "up",
  },
  {
    id: 2,
    title: "Delivered Orders",
    value: 8,
    icon: "bi bi-box-seam",
    iconColor: "text-green-500",
    iconBg: "bg-green-100",
    change: 3,
    changeText: "more than last month",
    trend: "up",
  },
  {
    id: 3,
    title: "Pending Orders",
    value: 2,
    icon: "bi bi-clock",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-100",
    change: 1,
    changeText: "less than last month",
    trend: "down",
  },
  {
    id: 4,
    title: "Cancelled Orders",
    value: 1,
    icon: "bi bi-x-circle",
    iconColor: "text-red-500",
    iconBg: "bg-red-100",
    change: 1,
    changeText: "less than last month",
    trend: "down",
  },
];

const statusStyles = {
  Delivered: "bg-green-100 text-green-600",
  Processing: "bg-orange-100 text-orange-600",
  Pending: "bg-blue-100 text-blue-600",
  Shipped: "bg-purple-100 text-purple-600",
  Cancelled: "bg-red-100 text-red-600",
};
const orders = [
  {
    id: "#ORD-1001",
    product: { name: "Men's Winter Leathers Jackets", image: "/images/jacket.png" },
    date: "2026-09-28T10:24:00",
    status: "Delivered",
    amount: 48.0,
  },
  {
    id: "#ORD-1002",
    product: { name: "Women's Summer Dress", image: "/images/dress.png" },
    date: "2026-09-28T09:17:00",
    status: "Processing",
    amount: 96.0,
  },
  {
    id: "#ORD-1003",
    product: { name: "Classic Running Shoes", image: "/images/shoes.png" },
    date: "2026-09-27T16:32:00",
    status: "Pending",
    amount: 72.0,
  },
  {
    id: "#ORD-1004",
    product: { name: "Leather Travel Bag", image: "/images/bag.png" },
    date: "2026-09-27T12:18:00",
    status: "Shipped",
    amount: 85.0,
  },
  {
    id: "#ORD-1005",
    product: { name: "Smart Watch Series 5", image: "/images/watch.png" },
    date: "2026-09-27T15:45:00",
    status: "Delivered",
    amount: 120.0,
  },
];


import { useState } from 'react';
function Dashboard() {
    const [open, setOpen] = useState(false);
    const today = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    const formatDate =(iso) => (
        new Date(iso).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }));
        const formatTime = (iso) => (
            new Date(iso).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
            }));
    function logout() {
        console.log("User logged out");
    }
    
    return (
        <div className="w-full h-min-[100vh] bg-[var(--cultured)] shadow-md">
            <div className="head shadow-md py-2 flex items-center justify-between px-4 bg-[var(--white)]">
                <div className="search relative flex-1 max-w-xl">
                    <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-[length:var(--fs-2)]"></i>
                    <input type="text" placeholder="Search..."  className="p-2 pl-12 w-full shadow-md rounded-full"/>
                </div>
                <div className="icons flex items-center gap-8">
                    <i className="bi bi-bell text-[length:var(--fs-2)] cursor-pointer"></i>
                    <i className="bi bi-cart text-[length:var(--fs-2)] cursor-pointer"></i>
                    <div className="profile flex items-center gap-3 cursor-pointer" onClick={()=> setOpen(!open)}>
                        <img src="/logo.png" alt="Profile" className="w-10 h-10 border border-gray-300 rounded-full"/>
                        <div className='relative' >
                            <p className="">John Doe</p>
                            <p className=" text-gray-500">Buyer 
                                <button className="ml-2 text-gray-500 hover:text-gray-700 focus:outline-none">
                                    <i class="bi bi-caret-down"></i>
                                </button>
                                {open && (
                                    <div className="float_l absolute top-full right-0 bg-white shadow-md rounded-md h-10 w-50">
                                <button onClick={logout} className="text-gray-800 bg-red-500 px-2 rounded-md hover:text-white cursor-pointer h-full w-full hover:text-gray-700 focus:outline-none">
                                    Logout
                                </button>
                                </div>
                                )}
                            </p>
                            
                        </div>
                    </div>
                </div>
            </div>
            <div className="stock">
                <div className="px-4 py-2 flex items-center justify-between ">
                    <h1 className='text-lg font-bold'>Welcome John Doe</h1>
                    <p>Today: {today}</p>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4 px-4 ">
                    {orderStats.map((stat) => (
                        <div key={stat.id} className="bg-white shadow-md rounded-lg p-4 flex items-center gap-4">
                            <div className={` h-10 w-10 flex items-center justify-center rounded-full ${stat.iconBg}`}>
                                <i className={`${stat.icon} ${stat.iconColor}`}></i>
                            </div>
                            <div className="flex flex-col gap-2">
                                <p className="text-gray-500">{stat.title}</p>
                                <p className="text-2xl font-bold">{stat.value}</p>
                                <p className={`text-xs ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                                    <i className={`bi ${stat.trend === "up" ? "bi-arrow-up" : "bi-arrow-down"}`}></i>
                                    {stat.change}  {stat.changeText}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="overview px-4 py-2 mt-4 flex gap-4 justify-between ">
                    <div className='recent-orders w-[70%]'>
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-semibold">Recent Orders</h2>
                                <a href="/MyOrders" className="text-sm text-blue-600 hover:underline">
                                View All Orders <i className="bi bi-arrow-right"></i>
                                </a>
                            </div>
                            <table className="w-full bg-white shadow-md rounded-lg">
                                <thead>
                                    <tr className="bg-gray-100 text-[length:var(--fs-9)]">
                                        <th className="py-2 px-4 text-left">Order ID</th>
                                        <th className="py-2 px-4 text-left">Product</th>
                                        <th className="py-2 px-4 text-left">Date & Time</th>
                                        <th className="py-2 px-4 text-left">Status</th>
                                        <th className="py-2 px-4 text-left">Amount</th>
                                        <th className="py-2 px-4 text-left">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order)=> (
                                        <tr key={order.id} className="border-b border-gray-200 text-xs">
                                            <td className="py-2 px-4">{order.id}</td>
                                            <td className="py-2 px-4 flex items-center gap-2">
                                                <img src={order.product.image} alt={order.product.name} className="w-10 h-10 object-cover rounded"/>
                                                {order.product.name}
                                            </td>
                                            <td className="py-2 px-4">
                                                <div>{formatDate(order.date)},</div>
                                                <div>
                                                    {formatTime(order.date)}
                                                </div>
                                                </td>
                                            <td className="py-2 px-4">
                                                <span className={`py-1 px-2 rounded-full text-xs ${statusStyles[order.status] || statusStyles.Pending}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="py-2 px-4">${order.amount.toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                    </div>
                    <div className='quick-links w-[30%]'>
                        <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
                        <ul className="space-y-2">
                            <li><a href="/profile" className="text-blue-600 hover:underline">Manage Profile</a></li>
                            <li><a href="/settings" className="text-blue-600 hover:underline">Settings</a></li>
                            <li><a href="/support" className="text-blue-600 hover:underline">Support</a></li>
                        </ul>
                    </div>
            </div>
            <div className="recent_activity ">

            </div>
        
        </div>
    )
}

export default Dashboard;
