const Message = ({ variant, children }) => {
    const getStyles = () => {
        switch (variant) {
            case 'danger':
                return 'bg-red-100 border-red-400 text-red-700';
            case 'success':
                return 'bg-green-100 border-green-400 text-green-700';
            case 'info':
                return 'bg-blue-100 border-blue-400 text-blue-700';
            default:
                return 'bg-blue-100 border-blue-400 text-blue-700';
        }
    };

    return (
        <div className={`p-4 mb-4 border rounded ${getStyles()}`}>
            {children}
        </div>
    );
};

Message.defaultProps = {
    variant: 'info',
};

export default Message;
