
import Sidebar from './Dashboard/Sidebar';
import Dashboard from './Dashboard/DashboardPages/Dashboard';
function BuyerDashboard() {
    return (
        <div className='grid grid-cols-[20%_80%]'>
            <div className=''>
                <Sidebar />
            </div>
            <div className=''>
                <Dashboard />
            </div>

        </div>
    )
}

export default BuyerDashboard;
