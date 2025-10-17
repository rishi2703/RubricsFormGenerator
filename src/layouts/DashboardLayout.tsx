import React, { useRef } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu, Bell, User, LogOut, Expand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import screenfull from 'screenfull';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCurrentUser } from '@/hooks/redux';
import { useLogoutMutation } from '@/store/api/authApi';
import { useDispatch } from 'react-redux';
import { logout as logoutAction } from '@/store';
import { Sidebar } from '@/components/common/Sidebar';

export function DashboardLayout() {
  const user = useCurrentUser();
  const [logout] = useLogoutMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const handleLogout = async () => {
    try {
      await logout().unwrap();
      dispatch(logoutAction());
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };
  const ref = useRef<HTMLDivElement>(null);

  const toggleFullScreen = () => {
    if (screenfull.isEnabled) {
      screenfull.toggle();
    }
  };

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-[#151517] flex flex-col ">
      <header className="h-16 bg-[#202024] order-b px-4 flex items-center justify-between sticky top-0 z-40">
        <Button
        variant={'ghost'}
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white  hover:text-[#2ee827]"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={toggleFullScreen}>
            <Expand className="h-5 w-5   text-white hover:text-[#2ee827]" />
            <span className="sr-only">Full Screen</span>
          </Button>

          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5 text-white hover:text-[#2ee827]" />
            <span className="sr-only">Notifications</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative rounded-full">
                <User className="h-5 w-5 text-white hover:text-[#2ee827]" />
                <span className="sr-only">User menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden lg:block w-64 bg-[#151517]">
          <Sidebar
            isOpen={sidebarOpen}
            onToggle={() => {
              setSidebarOpen(!sidebarOpen);
            }}
          />
        </aside>

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>

  
    </div>
  );
}
