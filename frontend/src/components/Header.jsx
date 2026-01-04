import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import { useState } from 'react';
import SearchBox from './SearchBox';

const Header = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [logoutApiCall] = useLogoutMutation();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [adminDropdownOpen, setAdminDropdownOpen] = useState(false);

    const logoutHandler = async () => {
        try {
            await logoutApiCall().unwrap();
            dispatch(logout());
            navigate('/login');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <header className='bg-gray-900 text-white'>
            <nav className='container mx-auto flex items-center justify-between py-4 px-6'>
                <div className='flex items-center'>
                    <Link to='/' className='text-2xl font-bold font-mono text-purple-400 hover:text-purple-300 mr-6'>
                        ProShop
                    </Link>
                    <SearchBox />
                </div>
                <div className='flex items-center space-x-6 font-medium'>
                    <Link to='/cart' className='flex items-center hover:text-gray-300 transition-colors'>
                        <i className='fas fa-shopping-cart mr-1'></i> Cart
                        {cartItems.length > 0 && (
                            <span className='ml-1 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full'>
                                {cartItems.reduce((a, c) => a + c.qty, 0)}
                            </span>
                        )}
                    </Link>
                    {userInfo ? (
                        <div className='relative'>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className='flex items-center hover:text-gray-300 focus:outline-none'
                            >
                                {userInfo.name} <i className='fas fa-caret-down ml-1'></i>
                            </button>
                            {dropdownOpen && (
                                <div className='absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded shadow-xl z-50'>
                                    <Link
                                        to='/profile'
                                        className='block px-4 py-2 hover:bg-gray-100'
                                        onClick={() => setDropdownOpen(false)}
                                    >
                                        Profile
                                    </Link>
                                    <button
                                        onClick={logoutHandler}
                                        className='block w-full text-left px-4 py-2 hover:bg-gray-100'
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to='/login' className='flex items-center hover:text-gray-300 transition-colors'>
                            <i className='fas fa-user mr-1'></i> Sign In
                        </Link>
                    )}
                    {userInfo && userInfo.isAdmin && (
                        <div className='relative'>
                            <button
                                onClick={() => setAdminDropdownOpen(!adminDropdownOpen)}
                                className='flex items-center hover:text-gray-300 focus:outline-none'
                            >
                                Admin <i className='fas fa-caret-down ml-1'></i>
                            </button>
                            {adminDropdownOpen && (
                                <div className='absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded shadow-xl z-50'>
                                    <Link
                                        to='/admin/productlist'
                                        className='block px-4 py-2 hover:bg-gray-100'
                                        onClick={() => setAdminDropdownOpen(false)}
                                    >
                                        Products
                                    </Link>
                                    <Link
                                        to='/admin/orderlist'
                                        className='block px-4 py-2 hover:bg-gray-100'
                                        onClick={() => setAdminDropdownOpen(false)}
                                    >
                                        Orders
                                    </Link>
                                    <Link
                                        to='/admin/userlist'
                                        className='block px-4 py-2 hover:bg-gray-100'
                                        onClick={() => setAdminDropdownOpen(false)}
                                    >
                                        Users
                                    </Link>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
