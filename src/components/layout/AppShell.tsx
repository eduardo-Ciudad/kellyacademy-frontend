import { Outlet } from 'react-router-dom';
import { BottomNav } from '@/components/layout/BottomNav';
import { Sidebar } from '@/components/layout/Sidebar';
import { TourProvider } from '@/features/tour/TourProvider';
import { SheetStateProvider } from '@/components/layout/SheetState';

export function AppShell() {
  return (
    <TourProvider>
      <SheetStateProvider>
        <div className="bg-bg min-h-screen font-sans">
          <Sidebar />
          <main className="min-h-screen pb-[calc(var(--bottom-nav-h)+24px)] lg:ml-[248px] lg:px-12 lg:py-8 lg:pb-0">
            <div className="mx-auto max-w-[1200px]">
              <Outlet />
            </div>
          </main>
          <BottomNav />
        </div>
      </SheetStateProvider>
    </TourProvider>
  );
}
