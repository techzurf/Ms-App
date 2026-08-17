import { Crown, CheckSquare, Wallet, Clock, Heart, HeadphonesIcon } from 'lucide-react';

export function MembershipScreen() {
  const isMember = true; // Simulating active member state for the dashboard

  if (isMember) {
    return (
      <div className="flex flex-col">
        <header className="bg-gradient-to-br from-[#24439A] to-blue-900 px-5 pt-12 pb-24 relative overflow-hidden text-white rounded-b-[2rem]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2 text-blue-200">
                <Crown className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Premium</span>
              </div>
              <h1 className="text-[24px] font-bold mb-1">MS World Travel Club</h1>
              <div className="inline-flex items-center gap-1.5 bg-green-500/20 text-green-300 text-xs font-bold px-2 py-1 rounded mt-2 uppercase tracking-wide border border-green-500/20">
                <CheckSquare className="w-3 h-3" /> Active
              </div>
            </div>
          </div>
        </header>

        <main className="px-5 -mt-16">
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 mb-6 relative z-10">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
              <div>
                <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider mb-1">Member ID</p>
                <p className="text-[16px] font-mono font-bold text-[#101828]">MSW-2026-8942</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider mb-1">Valid Until</p>
                <p className="text-[14px] font-bold text-[#101828]">17 Aug 2027</p>
              </div>
            </div>
            
            <div className="bg-[#F5F7FB] rounded-2xl p-4 flex items-center justify-between border border-[#24439A]/10">
              <div>
                <p className="text-[13px] font-semibold text-[#24439A] mb-0.5">Travel Credits</p>
                <p className="text-[22px] font-black text-[#24439A]">₹2,500</p>
              </div>
              <button className="bg-[#24439A] text-white text-[12px] font-bold px-4 py-2 rounded-lg shadow-sm">
                Redeem
              </button>
            </div>
          </div>

          <h3 className="text-[18px] font-bold text-[#101828] mb-4 px-1">Your Benefits</h3>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              { icon: Wallet, label: 'Document Wallet' },
              { icon: Clock, label: 'Travel Reminders' },
              { icon: Heart, label: 'Haj / Umrah' },
              { icon: HeadphonesIcon, label: 'Priority Support' }
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-4 rounded-[20px] shadow-sm border border-slate-100 flex flex-col gap-3">
                <div className="w-10 h-10 bg-[#24439A]/10 rounded-full flex items-center justify-center text-[#24439A]">
                  <benefit.icon className="w-5 h-5" />
                </div>
                <span className="text-[14px] font-semibold text-[#101828] leading-tight">{benefit.label}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-[#24439A] text-white rounded-[24px] p-6 shadow-sm border border-[#24439A]">
            <h3 className="text-[18px] font-bold mb-2">Refer a Friend</h3>
            <p className="text-blue-100 text-[14px] mb-5 leading-relaxed">Invite friends to MS World Travel Club and earn ₹500 travel credit for each successful referral.</p>
            <button className="w-full bg-white text-[#24439A] font-bold py-3.5 rounded-xl shadow-sm text-[15px]">Share Invite Link</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <header className="bg-white px-5 pt-12 pb-4 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Travel Club</h1>
      </header>

      <main className="flex-1 px-5 pt-6 pb-8 overflow-y-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Travel More.<br/>Travel Smarter.</h2>
          <p className="text-slate-500 font-medium text-sm">Join the premium travel club by MS World Travels.</p>
        </div>

        <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-3xl p-6 shadow-xl text-white mb-8">
          <div className="text-3xl font-black mb-1">₹500 <span className="text-base font-medium text-blue-200">/ Year</span></div>
          <p className="text-blue-200 text-sm mb-6">Unlock a world of travel convenience.</p>
          <button className="w-full bg-white text-blue-950 font-bold py-4 rounded-xl shadow-[0_4px_12px_rgba(255,255,255,0.2)] hover:bg-slate-50 transition-colors">
            Become a Member
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 mb-2 px-1">Benefits</h3>
          
          {[
            { title: 'My Travel Companion', desc: 'Organize your trips and travel information.' },
            { title: 'Document Wallet', desc: 'Keep your travel documents securely organized.' },
            { title: 'Travel Reminders', desc: 'Passport, visa and trip reminders.' },
            { title: 'Haj / Umrah Companion', desc: 'Dedicated pilgrimage travel assistance.' },
            { title: 'Member Travel Offers', desc: 'Access exclusive member-only discounts.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-700 shrink-0 mt-0.5">
                <CheckSquare className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
