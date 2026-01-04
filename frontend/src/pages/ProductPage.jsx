import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useGetProductDetailsQuery, useCreateReviewMutation } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';
import Rating from '../components/Rating';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { addBaseUrl } from '../utils/imageUtils';

const ProductPage = () => {
    const { id: productId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [qty, setQty] = useState(1);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const {
        data: product,
        isLoading,
        error,
        refetch,
    } = useGetProductDetailsQuery(productId);

    const [createReview, { isLoading: loadingProductReview, error: reviewError }] = useCreateReviewMutation();

    const { userInfo } = useSelector((state) => state.auth);

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await createReview({
                productId,
                rating,
                comment
            }).unwrap();
            refetch();
            toast.success('Review Submitted');
            setRating(0);
            setComment('');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    return (
        <>
            <Link className='btn btn-light my-3 text-gray-700 hover:text-gray-900 border px-3 py-2 rounded' to='/'>
                Go Back
            </Link>
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error?.data?.message || error.error}</Message>
            ) : (
                <>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-5'>
                        <div>
                            <img
                                className='w-full rounded-lg shadow-lg'
                                src={addBaseUrl(product.image)}
                                alt={product.name}
                            />
                        </div>
                        <div className='flex flex-col space-y-4'>
                            <div className='border-b pb-4'>
                                <h3 className='text-2xl font-bold'>{product.name}</h3>
                                <div className='mt-2'>
                                    <Rating value={product.rating} text={`${product.numReviews} reviews`} />
                                </div>
                                <p className='text-xl font-bold mt-2'>Price: ${product.price}</p>
                            </div>
                            <div className='border-b pb-4'>
                                <p className='text-gray-600'>Description: {product.description}</p>
                            </div>
                        </div>
                        <div className='md:col-span-1'>
                            <div className='border rounded-lg shadow-md p-6'>
                                <div className='flex justify-between items-center mb-4'>
                                    <span className='font-bold'>Price:</span>
                                    <span className='font-bold'>${product.price}</span>
                                </div>
                                <div className='flex justify-between items-center mb-4'>
                                    <span className='font-bold'>Status:</span>
                                    <span>{product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}</span>
                                </div>

                                {product.countInStock > 0 && (
                                    <div className='flex justify-between items-center mb-4'>
                                        <span className='font-bold'>Qty:</span>
                                        <select
                                            className='border rounded p-2'
                                            value={qty}
                                            onChange={(e) => setQty(Number(e.target.value))}
                                        >
                                            {[...Array(product.countInStock).keys()].map((x) => (
                                                <option key={x + 1} value={x + 1}>
                                                    {x + 1}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                <button
                                    className={`w-full py-2 rounded text-white font-bold transition-colors ${product.countInStock === 0
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-black hover:bg-gray-800'
                                        }`}
                                    type='button'
                                    disabled={product.countInStock === 0}
                                    onClick={addToCartHandler}
                                >
                                    Add To Cart
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className='mt-10'>
                        <h2 className='text-2xl font-bold mb-4'>Reviews</h2>
                        {product.reviews.length === 0 && <Message>No Reviews</Message>}
                        <ul>
                            {product.reviews.map((review) => (
                                <li key={review._id} className='border-b mb-4 pb-4'>
                                    <strong>{review.name}</strong>
                                    <Rating value={review.rating} />
                                    <p>{review.createdAt.substring(0, 10)}</p>
                                    <p>{review.comment}</p>
                                </li>
                            ))}
                            <li className='border-b mb-4 pb-4'>
                                <h2 className='text-xl font-bold mb-2'>Write a Customer Review</h2>
                                {userInfo ? (
                                    <form onSubmit={submitHandler}>
                                        <div className='mb-4'>
                                            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='rating'>Rating</label>
                                            <select
                                                id='rating'
                                                value={rating}
                                                onChange={(e) => setRating(Number(e.target.value))}
                                                className='shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                                            >
                                                <option value=''>Select...</option>
                                                <option value='1'>1 - Poor</option>
                                                <option value='2'>2 - Fair</option>
                                                <option value='3'>3 - Good</option>
                                                <option value='4'>4 - Very Good</option>
                                                <option value='5'>5 - Excellent</option>
                                            </select>
                                        </div>
                                        <div className='mb-4'>
                                            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='comment'>Comment</label>
                                            <textarea
                                                id='comment'
                                                rows='3'
                                                value={comment}
                                                onChange={(e) => setComment(e.target.value)}
                                                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                                            ></textarea>
                                        </div>
                                        <button
                                            type='submit'
                                            disabled={loadingProductReview}
                                            className='bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
                                        >
                                            Submit
                                        </button>
                                    </form>
                                ) : (
                                    <Message>
                                        Please <Link to='/login' className='text-blue-600 hover:underline'>sign in</Link> to write a review
                                    </Message>
                                )}
                            </li>
                        </ul>
                    </div>
                </>
            )}
        </>
    );
};

export default ProductPage;
