import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const SearchBox = () => {
    const navigate = useNavigate();
    const { keyword: urlKeyword } = useParams();

    const [keyword, setKeyword] = useState(urlKeyword || '');

    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/search/${keyword}`);
            setKeyword('');
        } else {
            navigate('/');
        }
    };

    return (
        <form onSubmit={submitHandler} className='flex'>
            <input
                type='text'
                name='q'
                onChange={(e) => setKeyword(e.target.value)}
                value={keyword}
                placeholder='Search Products...'
                className='mr-sm-2 ml-sm-5 border rounded p-2 text-black'
            />
            <button type='submit' className='p-2 mx-2 bg-green-500 text-white rounded hover:bg-green-600'>
                Search
            </button>
        </form>
    );
};

export default SearchBox;
