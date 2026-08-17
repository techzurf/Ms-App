import { UserCircle2, Settings, FileText, Bell, Users, HelpCircle, Shield, LogOut, ChevronRight, Crown, CreditCard } from 'lucide-react';

export function AccountScreen() {
  const menuGroups = [
    {
      title: 'General',
      items: [
        { icon: UserCircle2, label: 'My Profile' },
        { icon: CreditCard, label: 'My Bookings' },
        { icon: FileText, label: 'My Documents' },
        { icon: Bell, label: 'Travel Reminders' },
      ]
    },
    {
      title: 'Club',
      items: [
        { icon: Crown, label: 'Membership', value: 'Active' },
        { icon: Users, label: 'Family Travel' },
      ]
    },
    {
      title: 'Support & Settings',
      items: [
        { icon: Settings, label: 'Settings' },
        { icon: HelpCircle, label: 'Help & Support' },
        { icon: Shield, label: 'Privacy & Terms' },
      ]
    }
  ];

  return (
    <div className="flex flex-col">
      <header className="bg-white px-5 pt-12 pb-6 shadow-sm z-10 flex flex-col items-center border-b border-slate-100">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4 relative shadow-sm border border-slate-200 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80" alt="Profile" className="w-full h-full object-cover" />
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
            <div className="w-6 h-6 bg-[#E5232A] rounded-full flex items-center justify-center text-white">
              <Crown className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
        <h1 className="text-[20px] font-bold text-[#101828] mb-1">Ahmed Mohammed</h1>
        <p className="text-[14px] font-medium text-[#667085] mb-3">+971 50 123 4567</p>
        <div className="bg-[#24439A]/10 text-[#24439A] text-[12px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide">
          Club Member
        </div>
      </header>

      <main className="px-5 pt-6 space-y-8">
        {menuGroups.map((group, i) => (
          <div key={i}>
            <h3 className="text-[11px] font-bold text-[#667085] uppercase tracking-wider mb-3 pl-2">{group.title}</h3>
            <div className="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden">
              {group.items.map((item, j) => (
                <button key={j} className={`w-full flex items-center justify-between p-4 bg-white active:bg-slate-50 transition-colors ${j !== group.items.length - 1 ? 'border-b border-slate-50' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#F5F7FB] rounded-xl flex items-center justify-center text-[#24439A]">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[14px] font-semibold text-[#101828]">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.value && (
                      <span className="text-[12px] font-bold text-[#24439A] bg-[#24439A]/10 px-2 py-1 rounded">{item.value}</span>
                    )}
                    <ChevronRight className="w-5 h-5 text-slate-300" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div>
          <button className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-[#E5232A] rounded-[20px] shadow-sm border border-red-100 font-bold active:bg-red-100 transition-colors">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
          <p className="text-center text-[12px] font-medium text-[#667085] mt-6">App Version 1.0.0</p>
        </div>
      </main>
    </div>
  );
}
