
import { useState } from 'react';
function Dashboard() {
    const [open, setOpen] = useState(false);
    function logout() {
        console.log("User logged out");
    }
    return (
        <div className="w-full h-[100vh] bg-[var(--white)] shadow-md">
            <div className="head shadow-md py-2 flex items-center justify-between px-4">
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
        
        </div>
    )
}

export default Dashboard;
