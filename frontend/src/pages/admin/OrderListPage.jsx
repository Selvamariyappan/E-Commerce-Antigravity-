import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';
import { Link } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';

const OrderListPage = () => {
    const { data: orders, isLoading, error } = useGetOrdersQuery();

    return (
        <>
            <h1 className='text-3xl font-bold mb-6'>Orders</h1>
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error?.data?.message || error.error}</Message>
            ) : (
                <div className='overflow-x-auto relative shadow-md sm:rounded-lg'>
                    <table className='w-full text-sm text-left text-gray-500'>
                        <thead className='text-xs text-gray-700 uppercase bg-gray-50'>
                            <tr>
                                <th scope='col' className='py-3 px-6'>ID</th>
                                <th scope='col' className='py-3 px-6'>USER</th>
                                <th scope='col' className='py-3 px-6'>DATE</th>
                                <th scope='col' className='py-3 px-6'>TOTAL</th>
                                <th scope='col' className='py-3 px-6'>PAID</th>
                                <th scope='col' className='py-3 px-6'>DELIVERED</th>
                                <th scope='col' className='py-3 px-6'></th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id} className='bg-white border-b hover:bg-gray-50'>
                                    <td className='py-4 px-6'>{order._id}</td>
                                    <td className='py-4 px-6'>{order.user && order.user.name}</td>
                                    <td className='py-4 px-6'>{order.createdAt.substring(0, 10)}</td>
                                    <td className='py-4 px-6'>${order.totalPrice}</td>
                                    <td className='py-4 px-6'>
                                        {order.isPaid ? (
                                            order.paidAt.substring(0, 10)
                                        ) : (
                                            <FaTimes style={{ color: 'red' }} />
                                        )}
                                    </td>
                                    <td className='py-4 px-6'>
                                        {order.isDelivered ? (
                                            order.deliveredAt.substring(0, 10)
                                        ) : (
                                            <FaTimes style={{ color: 'red' }} />
                                        )}
                                    </td>
                                    <td className='py-4 px-6'>
                                        <Link to={`/order/${order._id}`} className='font-medium text-blue-600 hover:underline'>
                                            Details
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
};

export default OrderListPage;
