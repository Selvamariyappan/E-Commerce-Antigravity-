import { Link } from 'react-router-dom';
import { Carousel, Image } from 'react-bootstrap';
import Loader from './Loader';
import Message from './Message';
import { useGetTopProductsQuery } from '../slices/productsApiSlice';
import { addBaseUrl } from '../utils/imageUtils';

const ProductCarousel = () => {
    const { data: products, isLoading, error } = useGetTopProductsQuery();

    return isLoading ? (
        <Loader />
    ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
    ) : (
        <Carousel pause='hover' className='bg-gray-900 mb-4 rounded-lg overflow-hidden' data-bs-theme="dark">
            {products.map((product) => (
                <Carousel.Item key={product._id}>
                    <Link to={`/product/${product._id}`}>
                        <Image src={addBaseUrl(product.image)} alt={product.name} fluid className='mx-auto h-[400px] object-cover' />
                        <Carousel.Caption className='bottom-0 bg-black/50 p-4 w-full left-0 right-0 static'>
                            <h2 className='text-white text-xl'>
                                {product.name} (${product.price})
                            </h2>
                        </Carousel.Caption>
                    </Link>
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default ProductCarousel;
