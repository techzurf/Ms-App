import { Home, Map, Compass, Crown, User } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'trips', label: 'Trips', icon: Map },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'membership', label: 'Membership', icon: Crown },
    { id: 'account', label: 'Account', icon: User },
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-2xl mx-auto left-0 right-0 bg-white border-t border-slate-200 z-50">
      <nav className="px-4 py-3 flex justify-between items-center w-full">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-[#24439A]' : 'text-[#667085]'
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold">
                {tab.label === 'Membership' ? 'Club' : tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
