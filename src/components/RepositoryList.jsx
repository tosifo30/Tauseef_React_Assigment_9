import RepoCard from "./RepoCard";

const RepositoryList = () => {

  const repos = [
  {
    name: "tensorflow",
    description: "Machine learning framework for everyone",
    language: "C++",
    stars: "182k",
  },
  {
    name: "vscode",
    description: "The world's favorite code editor",
    language: "TypeScript",
    stars: "165k",
  },
  {
    name: "kubernetes",
    description: "Production-grade container orchestration",
    language: "Go",
    stars: "105k",
  },
  {
    name: "rust",
    description: "Empowering everyone to build reliable software",
    language: "Rust",
    stars: "98k",
  },
  {
    name: "flutter",
    description: "Google's UI toolkit for beautiful apps",
    language: "Dart",
    stars: "162k",
  },
  {
    name: "next.js",
    description: "The React framework for the web",
    language: "JavaScript",
    stars: "123k",
  }
];


  return (
    <div className="grid md:grid-cols-2 gap-6">
      
      {repos.map((repo, index) => (
        <RepoCard
          key={index}
          repoName={repo.name.toUpperCase()}
          description={repo.description}
          language={repo.language}
          stars={repo.stars}
        >
          🚀 Open Source Project
        </RepoCard>
      ))}

    </div>
  );
};

export default RepositoryList;
