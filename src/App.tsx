/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { TripsScreen } from './screens/TripsScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { MembershipScreen } from './screens/MembershipScreen';
import { AccountScreen } from './screens/AccountScreen';
import { Tab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'trips':
        return <TripsScreen />;
      case 'explore':
        return <ExploreScreen />;
      case 'membership':
        return <MembershipScreen />;
      case 'account':
        return <AccountScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#101828] font-sans selection:bg-[#24439A]/20 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto w-full max-w-2xl mx-auto pb-32">
        {renderScreen()}
      </div>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
