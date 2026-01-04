import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import { savePaymentMethod } from '../slices/cartSlice';

const PaymentPage = () => {
    const [paymentMethod, setPaymentMethod] = useState('PayPal');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    useEffect(() => {
        if (!shippingAddress.address) {
            navigate('/shipping');
        }
    }, [shippingAddress, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod));
        navigate('/placeorder');
    };

    return (
        <FormContainer>
            <h1 className='text-3xl font-bold mb-6'>Payment Method</h1>
            <form onSubmit={submitHandler}>
                <div className='mb-6'>
                    <label className='block text-gray-700 text-lg font-bold mb-2'>
                        Select Method
                    </label>
                    <div className='col-span-2'>
                        <div className='flex items-center mb-4'>
                            <input
                                id='PayPal'
                                type='radio'
                                name='paymentMethod'
                                value='PayPal'
                                className='w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500'
                                checked={paymentMethod === 'PayPal'}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            <label htmlFor='PayPal' className='ml-2 text-sm font-medium text-gray-900'>
                                PayPal or Credit Card
                            </label>
                        </div>
                        {/* Add Razorpay option if needed later, usually handled by backend service choice */}
                    </div>
                </div>
                <button
                    className='bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
                    type='submit'
                >
                    Continue
                </button>
            </form>
        </FormContainer>
    );
};

export default PaymentPage;
