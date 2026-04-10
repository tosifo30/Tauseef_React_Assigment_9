const ProfileSidebar = ({ followers, following, location, website }) => {
  return (
    <div className="p-6 border h-full bg-sky-400 text-white rounded-xl shadow-sm">
      
      <p className="p-2 "><strong>Followers:</strong> {followers}</p>
      <p className="p-2 "><strong>Following:</strong> {following}</p>
      <p className="p-2 "><strong>Location:</strong> {location}</p>
      
      <a 
        href={website} 
        className="text-blue-500 hover:underline block mt-2"
      >
        {website}
      </a>

    </div>
  );
};

export default ProfileSidebar;
