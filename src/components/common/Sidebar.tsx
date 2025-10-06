import React from 'react';
import { Form, NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Users,
  Settings,
  BarChart3,
  FileText,
  UserCog,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/utils';
import { useCurrentUser } from '@/hooks/redux';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  adminOnly?: boolean;
}

const navigation: NavItem[] = [
  { name: 'Group', href: '/groups', icon: Users },
  { name: 'Rubrics', href: '/groups/rubrics', icon: FileText },
];

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const location = useLocation();
  const user = useCurrentUser();
  // const isAdmin = user?.role === UserRole.ADMIN;
  const isAdmin = 'abc';

  const filteredNavigation = navigation.filter((item) => !item.adminOnly || isAdmin);

  return (
    <>
      {isOpen && <div className="fixed  z-20 bg-black/50 lg:hidden" onClick={onToggle} />}

      <div
        className={cn(
          'fixed  top-16 bottom-0 z-30 flex w-64 flex-col bg-card border-r transition-all duration-300',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-16'
        )}
      >
        <div className="flex h-16 items-center border-b px-4">
          <div className={cn('flex items-center', isOpen ? 'w-full' : 'justify-center')}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
              A v
            </div>
            {isOpen && <span className="ml-2 text-lg font-semibold">Admin Page</span>}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className={cn('hidden lg:flex h-6 w-6 ml-auto', !isOpen && 'fixed left-2 top-3 z-40')}
          >
            {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 space-y-1 p-2">
          {filteredNavigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;

            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={cn(
                  'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                  !isOpen && 'justify-center'
                )}
                title={!isOpen ? item.name : undefined}
              >
                <Icon className={cn('h-5 w-5', isOpen && 'mr-3')} />
                {isOpen && <span>{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>

        {isOpen && user && (
          <div className="border-t p-4">
            <div className="flex items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <UserCog className="h-4 w-4" />
              </div>
              <div className="ml-3 min-w-0 flex-1">
                {/* <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.role}</p> */}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
