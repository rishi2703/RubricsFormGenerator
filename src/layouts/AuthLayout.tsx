import React from 'react';
import { Outlet,} from 'react-router-dom';

export function AuthLayout() {

  return (
    <div className="min-h-screen flex justify-center bg-background">
      <Outlet />
    </div>
  );
}
