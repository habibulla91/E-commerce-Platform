
function Sidebar() {
    const menu = [
        { name: "My Dashboard", icon: "bi bi-house" },
        { name: "Messages", icon: "bi bi-chat-left-text" },
        { name: "My Order", icon: "bi bi-cart" },
        { name: "Wishlist", icon: "bi bi-heart" },
        { name: "My Reviews", icon: "bi bi-star" },
        { name: "Addresses", icon: "bi bi-geo-alt" },
        { name: "Payment Method", icon: "bi bi-credit-card-2-back-fill" },
        { name: "Profile", icon: "bi bi-person" },
        { name: "Help & support", icon: "bi bi-headset" }
    ];
    return (
        <div className="w-full h-[100vh] bg-[var(--white)] p-4 shadow-md">
            <div className="">
                <div className="logo flex items-center justify-center mb-3"><img src="/logo.png" alt="Anon" /></div>
                <ul className="navlinks text-[length:var(--fs-4)]">
                    {menu.map((item, index) => (
                        <li key={index} className="flex items-center pl-4 mb-3 cursor-pointer hover:bg-[var(--salmon-pink)] hover:text-white p-2 rounded-md">
                            <i className={`${item.icon} mr-4`}></i>
                            {item.name}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Sidebar
