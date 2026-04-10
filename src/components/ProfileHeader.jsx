const ProfileHeader = ({ name, username, bio, avatar }) => {
  return (
    <div className="flex items-center bg-sky-500 text-white gap-6 p-6 border-b">
      
      <img 
        src={avatar} 
        alt="profile" 
        className="w-24 h-24 rounded-full object-cover"
      />

      <div>
        <h1 className="text-2xl font-bold">{name}</h1>

        <p className="">@{username}</p>

        <p className="mt-2 text-sm">{bio}</p>

      </div>

    </div>
  );
};

export default ProfileHeader;
