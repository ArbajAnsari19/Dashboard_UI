import React, { isValidElement, cloneElement, ReactElement } from "react";
import { useNavigate } from "react-router-dom";


interface MainLayoutProps {
  children: ReactElement<{ onChatNowClick?: () => void }>;
}

const SIDEBAR_WIDTH = 64; // px

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const isCustomComponent = (element: ReactElement) => typeof element.type !== "string";

  const enhancedChild = isValidElement(children) && isCustomComponent(children) ? cloneElement(children) : children;

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <div className="h-screen flex flex-col relative bg-[url(https://img.freepik.com/free-photo/abstract-luxury-gradient-blue-background-smooth-dark-blue-with-black-vignette-studio-banner_1258-52393.jpg)] bg-cover bg-center bg-no-repeat">
      {/* Header */}
      <div className="flex items-center justify-between backdrop-blur-xl bg-white/5 border-b border-white/10 shadow-2xl z-50 relative h-16">
        <div 
          className="flex items-center justify-center px-4 py-2 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={handleLogoClick}
          title="Go to Dashboard"
        >
          <h1 className="text-xl font-bold text-white ml-2">Dashboard</h1>
        </div>
        <div className="flex items-center justify-center gap-2 mr-4">
          <h1 className="text-2xl text-[#b3b9ae] font-thin">|</h1>
        </div>
      </div>
      {/* Sidebar */}
      {/* Content Area */}
      <div className="flex-1 flex overflow-hidden" style={{ marginLeft: SIDEBAR_WIDTH }}>
        <main className="flex-1 overflow-hidden">{enhancedChild}</main>
      </div>
    </div>
  );
};

export default MainLayout;
