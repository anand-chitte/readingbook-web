import { useState, useRef, useEffect } from 'react';
import { User, Bell, LogOut, ChevronUp } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import Portal from './Portal';

const UserProfile = ({ isCollapsed }) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState({ bottom: 0, left: 0 });

  const popoverRef = useRef(null);
  const triggerRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isPopoverOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      
      setPopoverPosition({
        // Aligns bottom edges
        bottom: window.innerHeight - rect.bottom, 
        // To the right of the button with a gap
        left: rect.right + 8, 
      });
    }
  }, [isPopoverOpen, isCollapsed]);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        popoverRef.current && !popoverRef.current.contains(event.target) &&
        triggerRef.current && !triggerRef.current.contains(event.target)
      ) {
        setIsPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    dispatch(logout());
    setIsPopoverOpen(false);
  };


  return (
    // UPDATED: Border to dark color
    <div className="border-t border-gray-700"> 
      {/* Popover JSX remains the same */}
      {isPopoverOpen && (
        <Portal>
          <div
            ref={popoverRef}
            className="fixed bg-white w-64 rounded-lg shadow-lg border z-50"
            style={{ bottom: popoverPosition.bottom, left: popoverPosition.left }}
          >
            <div className="p-3 border-b">
                <div className="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/40" alt="user" className="w-10 h-10 rounded-full" />
                    <div>
                        <p className="font-semibold text-sm text-gray-800">user</p>
                        <p className="text-xs text-gray-500">m@example.com</p>
                    </div>
                </div>
            </div>
            <ul className="p-1">
                <li className="hover:bg-gray-100 rounded-md cursor-pointer">
                    <a href="#" className="flex items-center gap-3 text-sm p-2 text-gray-700">
                        <User size={16} /> Profile
                    </a>
                </li>
                <li className="hover:bg-gray-100 rounded-md cursor-pointer">
                     <a href="#" className="flex items-center gap-3 text-sm p-2 text-gray-700">
                        <Bell size={16} /> Notifications
                    </a>
                </li>
                <li className="hover:bg-gray-100 rounded-md cursor-pointer text-red-500">
                     <a href="#" onClick={handleLogout} className="flex items-center gap-3 text-sm p-2">
                        <LogOut size={16} /> Log out
                    </a>
                </li>
            </ul>
          </div>
        </Portal>
      )}

      {/* User Button */}
      <button 
        ref={triggerRef}
        // UPDATED: Hover state to dark color
        className="w-full flex items-center gap-3 p-3 hover:bg-gray-800" 
        onClick={() => setIsPopoverOpen(!isPopoverOpen)}
      >
        <img src="https://i.pravatar.cc/40" alt="user" className="w-10 h-10 rounded-full" />
        {!isCollapsed && (
          <div className="flex-1 text-left">
            {/* These elements inherit the text-gray-200 from the sidebar, which is visible on hover:bg-gray-800 */}
            <p className="font-semibold text-sm">user</p>
            <p className="text-xs text-gray-400">m@example.com</p>
          </div>
        )}
        {!isCollapsed && <ChevronUp size={20} className={`transition-transform ${isPopoverOpen ? 'rotate-180' : ''}`} />}
      </button>
    </div>
  );
};

export default UserProfile;