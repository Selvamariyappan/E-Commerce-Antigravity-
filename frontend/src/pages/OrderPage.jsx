import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useGetOrderDetailsQuery, usePayOrderMutation, useDeliverOrderMutation } from '../slices/ordersApiSlice';
import { useCreateRazorpayOrderMutation, useVerifyRazorpayPaymentMutation, useGetRazorpayKeyQuery } from '../slices/paymentApiSlice';
import { addBaseUrl } from '../utils/imageUtils';

const OrderPage = () => {
    const { id: orderId } = useParams();

    const { data: order, isLoading, error, refetch } = useGetOrderDetailsQuery(orderId);

    const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
    const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();

    const { data: razorpayKey } = useGetRazorpayKeyQuery();
    const [createRazorpayOrder] = useCreateRazorpayOrderMutation();
    const [verifyRazorpayPayment] = useVerifyRazorpayPaymentMutation();

    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (!order) {
            return;
        }
        const loadRazorpayScript = async () => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.async = true;
            document.body.appendChild(script);
        }
        loadRazorpayScript();
    }, [order]);


    const razorpayPaymentHandler = async () => {
        try {
            const orderData = await createRazorpayOrder(order.totalPrice).unwrap();

            const options = {
                key: razorpayKey.keyId,
                amount: orderData.amount,
                currency: 'INR',
                name: 'ProShop',
                description: 'Test Transaction',
                order_id: orderData.id,
                handler: async function (response) {
                    try {
                        await verifyRazorpayPayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        }).unwrap();

                        await payOrder({ orderId, details: { id: response.razorpay_payment_id, status: 'COMPLETED', email_address: userInfo.email } });
                        refetch();
                        toast.success('Payment Successful');
                    } catch (err) {
                        toast.error(err?.data?.message || err.error);
                    }
                },
                prefill: {
                    name: userInfo.name,
                    email: userInfo.email,
                    contact: '9999999999'
                },
                theme: {
                    color: '#3399cc'
                }
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.open();

        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    const deliverHandler = async () => {
        try {
            await deliverOrder(orderId);
            refetch();
            toast.success('Order Delivered');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    return isLoading ? (
        <Loader />
    ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
    ) : (
        <>
            <h1 className='text-3xl font-bold mb-6'>Order {order._id}</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='md:col-span-2'>
                    <div className='border-b pb-4 mb-4'>
                        <h2 className='text-xl font-bold mb-2'>Shipping</h2>
                        <p>
                            <strong>Name: </strong> {order.user.name}
                        </p>
                        <p>
                            <strong>Email: </strong> {order.user.email}
                        </p>
                        <p>
                            <strong>Address: </strong>
                            {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                        {order.isDelivered ? (
                            <Message variant='success'>Delivered on {order.deliveredAt}</Message>
                        ) : (
                            <Message variant='danger'>Not Delivered</Message>
                        )}
                    </div>

                    <div className='border-b pb-4 mb-4'>
                        <h2 className='text-xl font-bold mb-2'>Payment Method</h2>
                        <p>
                            <strong>Method: </strong>
                            {order.paymentMethod}
                        </p>
                        {order.isPaid ? (
                            <Message variant='success'>Paid on {order.paidAt}</Message>
                        ) : (
                            <Message variant='danger'>Not Paid</Message>
                        )}
                    </div>

                    <div className='border-b pb-4 mb-4'>
                        <h2 className='text-xl font-bold mb-2'>Order Items</h2>
                        {order.orderItems.length === 0 ? (
                            <Message>Order is empty</Message>
                        ) : (
                            <ul>
                                {order.orderItems.map((item, index) => (
                                    <li key={index} className='border-b py-2'>
                                        <div className='grid grid-cols-6 gap-4 items-center'>
                                            <div className='col-span-1'>
                                                <img src={addBaseUrl(item.image)} alt={item.name} className='w-full rounded' />
                                            </div>
                                            <div className='col-span-3'>
                                                <Link to={`/product/${item.product}`} className='text-blue-600 hover:text-blue-800'>
                                                    {item.name}
                                                </Link>
                                            </div>
                                            <div className='col-span-2'>
                                                {item.qty} x ${item.price} = ${item.qty * item.price}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

                <div className='md:col-span-1'>
                    <div className='border rounded shadow-md p-6'>
                        <h2 className='text-xl font-bold mb-4 border-b pb-2'>Order Summary</h2>
                        <div className='flex justify-between mb-2'>
                            <span>Items</span>
                            <span>${order.itemsPrice}</span>
                        </div>
                        <div className='flex justify-between mb-2'>
                            <span>Shipping</span>
                            <span>${order.shippingPrice}</span>
                        </div>
                        <div className='flex justify-between mb-2'>
                            <span>Tax</span>
                            <span>${order.taxPrice}</span>
                        </div>
                        <div className='flex justify-between mb-4 border-t pt-2 font-bold'>
                            <span>Total</span>
                            <span>${order.totalPrice}</span>
                        </div>
                        {!order.isPaid && (
                            <div className='w-full'>
                                {loadingPay && <Loader />}
                                <button
                                    onClick={razorpayPaymentHandler}
                                    className='w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition-colors'
                                >
                                    Pay with Razorpay
                                </button>
                            </div>
                        )}
                        {loadingDeliver && <Loader />}
                        {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
                            <div className='w-full border-t pt-4 mt-4'>
                                <button
                                    type='button'
                                    className='w-full bg-black text-white font-bold py-2 rounded hover:bg-gray-800 transition-colors'
                                    onClick={deliverHandler}
                                >
                                    Mark As Delivered
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default OrderPage;
