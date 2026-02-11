import { Link } from 'react-router-dom';

const EmptyState = ({
    icon = '📭',
    title = 'No items found',
    description = 'There are no items to display at the moment.',
    actionText,
    actionLink
}) => {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in">
            <div className="text-6xl mb-4 animate-bounce-subtle">{icon}</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-600 mb-6 max-w-md">{description}</p>
            {actionText && actionLink && (
                <Link to={actionLink} className="btn-primary">
                    {actionText}
                </Link>
            )}
        </div>
    );
};

export default EmptyState;
