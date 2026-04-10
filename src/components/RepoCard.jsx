const RepoCard = ({ repoName, description, language, stars, children }) => {
  return (
    <div className="border p-5 bg-sky-400 text-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
      
      <h2 className="text-lg font-semibold">{repoName}</h2>
      <p className="text-white text-sm mt-1">{description}</p>

      <div className="flex justify-between mt-4 text-sm">
        <span>🟢 {language}</span>
        <span>⭐ {stars}</span>
      </div>

      {/* Children */}
      {children && (
        <div className="mt-3 text-xs text-white border p-1.5 rounded pt-2">
          {children}
        </div>
      )}

    </div>
  );
};

export default RepoCard;
