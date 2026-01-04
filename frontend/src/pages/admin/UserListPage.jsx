import { FaTrash, FaTimes, FaEdit, FaCheck } from 'react-icons/fa';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { useGetUsersQuery, useDeleteUserMutation } from '../../slices/usersApiSlice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const UserListPage = () => {
    const { data: users, refetch, isLoading, error } = useGetUsersQuery();

    const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure')) {
            try {
                await deleteUser(id);
                toast.success('User deleted');
                refetch();
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    return (
        <>
            <h1 className='text-3xl font-bold mb-6'>Users</h1>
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
                                <th scope='col' className='py-3 px-6'>EMAIL</th>
                                <th scope='col' className='py-3 px-6'>ADMIN</th>
                                <th scope='col' className='py-3 px-6'></th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id} className='bg-white border-b hover:bg-gray-50'>
                                    <td className='py-4 px-6'>{user._id}</td>
                                    <td className='py-4 px-6'>{user.name}</td>
                                    <td className='py-4 px-6'><a href={`mailto:${user.email}`} className='text-blue-600 hover:underline'>{user.email}</a></td>
                                    <td className='py-4 px-6'>
                                        {user.isAdmin ? (
                                            <FaCheck style={{ color: 'green' }} />
                                        ) : (
                                            <FaTimes style={{ color: 'red' }} />
                                        )}
                                    </td>
                                    <td className='py-4 px-6 flex space-x-2'>
                                        <Link to={`/admin/user/${user._id}/edit`} className='font-medium text-blue-600 hover:underline'>
                                            <FaEdit />
                                        </Link>
                                        <button className='font-medium text-red-600 hover:underline' onClick={() => deleteHandler(user._id)}>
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

export default UserListPage;
