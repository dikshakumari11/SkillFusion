import { Link } from 'react-router-dom';

const CategoryCard = ({ icon, name, skillCount, color = 'purple' }) => {
    const colorClasses = {
        purple: 'from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
        pink: 'from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600',
        blue: 'from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600',
        orange: 'from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600',
        green: 'from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600',
        indigo: 'from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600'
    };

    return (
        <Link
            to={`/skills?category=${encodeURIComponent(name)}`}
            className={`block bg-gradient-to-br ${colorClasses[color]} p-6 rounded-2xl text-white hover-lift shadow-lg cursor-pointer group`}
        >
            <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-1">{name}</h3>
            <p className="text-white/90 text-sm">{skillCount} skills available</p>
        </Link>
    );
};

export default CategoryCard;
