import { Link } from 'react-router-dom';

const Paginate = ({ pages, page, isAdmin = false, keyword = '' }) => {
    return (
        pages > 1 && (
            <div className='flex justify-center mt-4'>
                {[...Array(pages).keys()].map((x) => (
                    <Link
                        key={x + 1}
                        to={
                            !isAdmin
                                ? keyword
                                    ? `/search/${keyword}/page/${x + 1}`
                                    : `/page/${x + 1}`
                                : `/admin/productlist/${x + 1}`
                        }
                    >
                        <div className={`mx-1 px-3 py-2 border rounded ${x + 1 === page ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-200'}`}>
                            {x + 1}
                        </div>
                    </Link>
                ))}
            </div>
        )
    );
};

export default Paginate;
