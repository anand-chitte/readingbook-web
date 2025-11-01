import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, Map, MapPin, Users, Gauge, BookText, FileText, Menu, 
  ChevronsLeft // <--- NEW ICON IMPORTED
} from 'lucide-react';
import UserProfile from './UserProfile';

const Sidebar = ({ isCollapsed, toggleSidebar }) => { 
  
  const mainNavLinks = [
    { icon: <LayoutDashboard size={20} />, text: 'Dashboard', path: '/' },
    { icon: <Building2 size={20} />, text: 'Division', path: '/division' },
    { icon: <Map size={20} />, text: 'Area', path: '/area' },
    { icon: <MapPin size={20} />, text: 'Zone', path: '/zone' },
  ];

  const secondaryNavLinks = [
    { icon: <Users size={20} />, text: 'Consumer', path: '/consumer' },
    { icon: <Gauge size={20} />, text: 'Meter', path: '/meter' },
    { icon: <BookText size={20} />, text: 'Reading', path: '/reading' },
    { icon: <FileText size={20} />, text: 'Reports', path: '/reports' },
  ];

  const sidebarClasses = `
    flex flex-col bg-gray-900 border-r border-gray-700 text-gray-200 transition-all duration-300 h-screen flex-shrink-0 
    ${isCollapsed ? 'w-20' : 'w-64'}
  `;
  
  const baseLinkClasses = "flex items-center gap-3 p-2 rounded-md";
  const activeLinkClasses = "bg-gray-700 text-white"; 
  const inactiveLinkClasses = "hover:bg-gray-800 text-gray-200"; 

  const getLinkClasses = ({ isActive }) => 
    `${baseLinkClasses} ${isCollapsed ? 'justify-center' : ''} ${isActive ? activeLinkClasses : inactiveLinkClasses}`;

  return (
    <aside className={sidebarClasses}>
      {/* Header */}
      <div className="flex items-center p-4 border-b border-gray-700 h-16">
        <div className={`font-bold text-lg ${isCollapsed ? 'hidden' : 'block'}`}>
          ReadingBook
        </div>
        
        {/* --- TOGGLE BUTTON ICON CHANGED HERE --- */}
        <button onClick={toggleSidebar} className="ml-auto p-2 rounded-md hover:bg-gray-800">
           {isCollapsed ? <Menu size={24} /> : <ChevronsLeft size={24} />} 
        </button>
      </div>

      {/* Navigation and Footer remain the same */}
      <nav className="flex-1 px-4 py-4 space-y-4 overflow-y-auto">
        
        {/* Main Navigation */}
        <div>
          <h3 className={`text-xs uppercase text-gray-400 font-semibold mb-2 ${isCollapsed ? 'text-center' : 'pl-2'}`}>
            {isCollapsed ? 'M' : 'Main'}
          </h3>
          <ul className="space-y-1">
            {mainNavLinks.map((link) => (
              <li key={link.text}>
                <NavLink to={link.path} className={getLinkClasses} end={link.path === '/'}>
                  {link.icon}
                  <span className={`${isCollapsed ? 'hidden' : 'block'}`}>{link.text}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Secondary Navigation */}
        <div>
          <h3 className={`text-xs uppercase text-gray-400 font-semibold mb-2 ${isCollapsed ? 'text-center' : 'pl-2'}`}>
            {isCollapsed ? 'S' : 'Secondary'}
          </h3>
          <ul className="space-y-1">
            {secondaryNavLinks.map((link) => (
              <li key={link.text}>
                <NavLink to={link.path} className={getLinkClasses}>
                  {link.icon}
                  <span className={`${isCollapsed ? 'hidden' : 'block'}`}>{link.text}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <UserProfile isCollapsed={isCollapsed} />
    </aside>
  );
};

export default Sidebar;