const SkillCard = ({ skill, onBook }) => {
    return (
        <div className="card hover-lift animate-scale-in">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{skill.name}</h3>
                    <p className="text-sm text-gray-600">{skill.category}</p>
                </div>
                <span className="badge badge-primary">{skill.level}</span>
            </div>

            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                    {skill.teacherName?.charAt(0) || 'T'}
                </div>
                <div>
                    <p className="font-semibold text-gray-800">{skill.teacherName}</p>
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-500 text-sm">★</span>
                        <span className="text-sm text-gray-600">{skill.rating || 4.5} ({skill.sessionsCount || 0} sessions)</span>
                    </div>
                </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {skill.description || 'Learn this skill from an experienced mentor'}
            </p>

            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                    <span className="text-xs badge badge-success">{skill.availability || 'Available'}</span>
                    {skill.experience && (
                        <span className="text-xs badge bg-purple-100 text-purple-800">{skill.experience}+ years</span>
                    )}
                </div>
                <button
                    onClick={() => onBook?.(skill)}
                    className="btn-primary text-sm px-4 py-2"
                >
                    Book Session
                </button>
            </div>
        </div>
    );
};

export default SkillCard;
