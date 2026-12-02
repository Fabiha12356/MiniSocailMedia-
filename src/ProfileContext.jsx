import { createContext, useContext, useState } from "react";

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [profilePic, setProfilePic] = useState(null);

  const updateProfilePic = (file) => {
    console.log("Context received:", file);
    if (!file) return;

    const url = URL.createObjectURL(file);
    setProfilePic(url);
  };

  return (
    <ProfileContext.Provider value={{ profilePic, updateProfilePic }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);