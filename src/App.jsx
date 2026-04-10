import ProfileHeader from "./components/ProfileHeader";
import ProfileSidebar from "./components/ProfileSidebar";
import RepositoryList from "./components/RepositoryList";

function App() {

  

  return (
    <div className="max-w-6xl mx-auto">

      {/* Header */}
      <ProfileHeader
        name="Tauseef Ahmad"
        username="tosifo004"
        bio="We r learning MERN stack develpment"
        avatar="/tosifo.png"
      />

      <div className="grid md:grid-cols-4 gap-6 p-6">

        {/* Sidebar */}
        <div className="md:col-span-1">
          <ProfileSidebar
            followers="100M"
            following="3"
            location="Pakistan"
            website="https://linuxfoundation.org"
          />
        </div>

        {/* Repo List */}
        <div className="md:col-span-3">
          <RepositoryList />
        </div>

      </div>

    </div>
  );
}

export default App;
