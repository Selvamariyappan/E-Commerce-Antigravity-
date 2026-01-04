import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);

    const [createOrder, { isLoading, error }] = useCreateOrderMutation();

    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice: cart.shippingPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice,
            }).unwrap();
            dispatch(clearCartItems());
            navigate(`/order/${res._id}`);
        } catch (err) {
            // Toast or Message can be used, defaulting to Message component display
            console.error(err);
        }
    };

    return (
        <>
            <h1 className='text-3xl font-bold mb-6'>Place Order</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='md:col-span-2'>
                    <div className='border-b pb-4 mb-4'>
                        <h2 className='text-xl font-bold mb-2'>Shipping</h2>
                        <p>
                            <strong>Address: </strong>
                            {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                            {cart.shippingAddress.postalCode},{' '}
                            {cart.shippingAddress.country}
                        </p>
                    </div>

                    <div className='border-b pb-4 mb-4'>
                        <h2 className='text-xl font-bold mb-2'>Payment Method</h2>
                        <strong>Method: </strong>
                        {cart.paymentMethod}
                    </div>

                    <div className='border-b pb-4 mb-4'>
                        <h2 className='text-xl font-bold mb-2'>Order Items</h2>
                        {cart.cartItems.length === 0 ? (
                            <Message>Your cart is empty</Message>
                        ) : (
                            <ul>
                                {cart.cartItems.map((item, index) => (
                                    <li key={index} className='border-b py-2'>
                                        <div className='grid grid-cols-6 gap-4 items-center'>
                                            <div className='col-span-1'>
                                                <img src={item.image} alt={item.name} className='w-full rounded' />
                                            </div>
                                            <div className='col-span-3'>
                                                <Link to={`/product/${item._id}`} className='text-blue-600 hover:text-blue-800'>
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
                            <span>${cart.itemsPrice}</span>
                        </div>
                        <div className='flex justify-between mb-2'>
                            <span>Shipping</span>
                            <span>${cart.shippingPrice}</span>
                        </div>
                        <div className='flex justify-between mb-2'>
                            <span>Tax</span>
                            <span>${cart.taxPrice}</span>
                        </div>
                        <div className='flex justify-between mb-4 border-t pt-2 font-bold'>
                            <span>Total</span>
                            <span>${cart.totalPrice}</span>
                        </div>
                        {error && <Message variant='danger'>{error?.data?.message || error.error}</Message>}

                        <button
                            type='button'
                            className='w-full bg-black text-white font-bold py-2 rounded hover:bg-gray-800 transition-colors disabled:opacity-50'
                            disabled={cart.cartItems.length === 0}
                            onClick={placeOrderHandler}
                        >
                            Place Order
                        </button>
                        {isLoading && <Loader />}
                    </div>
                </div>
            </div>
        </>
    );
};

export default PlaceOrderPage;
