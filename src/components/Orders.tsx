import { Outlet } from 'react-router-dom'

const Orders = () => {
    return (
        <div className='p-3'>
            <Outlet />
        </div>
    )
}

export default Orders