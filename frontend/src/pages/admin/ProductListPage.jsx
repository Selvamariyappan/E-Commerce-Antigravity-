import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { useGetProductsQuery, useCreateProductMutation, useDeleteProductMutation } from '../../slices/productsApiSlice';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

const ProductListPage = () => {
    const { data: products, isLoading, error, refetch } = useGetProductsQuery();
    const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation();
    const [deleteProduct, { isLoading: loadingDelete }] = useDeleteProductMutation();

    const navigate = useNavigate();

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await deleteProduct(id);
                toast.success('Product deleted');
                refetch();
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    const createProductHandler = async () => {
        if (window.confirm('Are you sure you want to create a new product?')) {
            try {
                await createProduct();
                refetch();
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    return (
        <>
            <div className='flex justify-between items-center mb-6'>
                <h1 className='text-3xl font-bold'>Products</h1>
                <button className='bg-black text-white px-4 py-2 rounded flex items-center hover:bg-gray-800' onClick={createProductHandler}>
                    <FaPlus className='mr-2' /> Create Product
                </button>
            </div>

            {loadingCreate && <Loader />}
            {loadingDelete && <Loader />}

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
                                <th scope='col' className='py-3 px-6'>NAME</th>
                                <th scope='col' className='py-3 px-6'>PRICE</th>
                                <th scope='col' className='py-3 px-6'>CATEGORY</th>
                                <th scope='col' className='py-3 px-6'>BRAND</th>
                                <th scope='col' className='py-3 px-6'></th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product._id} className='bg-white border-b hover:bg-gray-50'>
                                    <td className='py-4 px-6'>{product._id}</td>
                                    <td className='py-4 px-6'>{product.name}</td>
                                    <td className='py-4 px-6'>${product.price}</td>
                                    <td className='py-4 px-6'>{product.category}</td>
                                    <td className='py-4 px-6'>{product.brand}</td>
                                    <td className='py-4 px-6 flex space-x-2'>
                                        <Link to={`/admin/product/${product._id}/edit`} className='font-medium text-blue-600 hover:underline'>
                                            <FaEdit />
                                        </Link>
                                        <button className='font-medium text-red-600 hover:underline' onClick={() => deleteHandler(product._id)}>
                                            <FaTrash />
                                        </button>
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

export default ProductListPage;
