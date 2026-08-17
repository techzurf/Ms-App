import { Bell, UserCircle2, Plane, Building2, Crown, Calculator, CheckSquare, Wallet, Clock, ChevronRight, Globe, ShieldCheck, FileText, PhoneCall, Map as MapIcon, Calendar, Heart } from 'lucide-react';

export function HomeScreen() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="bg-white px-5 py-4 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#24439A] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">MS</span>
          </div>
          <h1 className="text-[#24439A] font-bold text-lg tracking-tight uppercase">MS WORLD TRAVELS</h1>
        </div>
        <div className="flex gap-4">
          <button className="relative">
            <Bell className="w-6 h-6 text-[#667085]" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-[#E5232A] rounded-full border-2 border-white"></span>
          </button>
          <button className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300 p-0">
             <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" alt="Profile" className="w-full h-full object-cover" />
          </button>
        </div>
      </header>

      <main className="px-5 pt-6 flex flex-col gap-8">
        {/* Hero */}
        <section className="space-y-1">
          <h2 className="text-[15px] font-medium text-[#667085]">Good Morning 👋</h2>
          <h3 className="text-[22px] font-bold text-[#101828] leading-tight">Where are you<br/>travelling next?</h3>
        </section>

        {/* My Next Trip */}
        <section className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-5">
              <h4 className="text-[13px] font-bold text-[#101828] uppercase opacity-80 tracking-wider">My Next Trip</h4>
              <span className="bg-[#E5232A]/10 text-[#E5232A] text-[12px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wide">In 12 Days</span>
            </div>
            
            <h5 className="text-[22px] font-bold text-[#101828] mb-0.5">Dubai, UAE</h5>
            <p className="text-[#667085] font-medium text-[14px] mb-5">12 Sep – 20 Sep</p>
            
            <div className="flex gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Plane className="w-4 h-4 text-[#24439A]" />
                <span className="text-[14px] font-semibold text-[#101828]">Flight</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#24439A]" />
                <span className="text-[14px] font-semibold text-[#101828]">Hotel</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#24439A]" />
                <span className="text-[14px] font-semibold text-[#101828]">Visa</span>
              </div>
            </div>

            <button className="w-full bg-[#24439A] text-white font-semibold py-3.5 rounded-xl shadow-sm transition-colors text-[15px]">
              View Trip Details
            </button>
          </div>
        </section>

        {/* Quick Services */}
        <section>
          <h4 className="text-[18px] font-bold text-[#101828] mb-4">Quick Services</h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Plane, label: 'Flights' },
              { icon: Building2, label: 'Hotels' },
              { icon: FileText, label: 'Visa' },
              { icon: Crown, label: 'Haj / Umrah' },
              { icon: MapIcon, label: 'Tour Packages' },
              { icon: ShieldCheck, label: 'Travel Insurance' },
              { icon: FileText, label: 'Attestation' },
              { icon: PhoneCall, label: 'Travel Assistance' }
            ].map((service, i) => (
              <button key={i} className="flex items-center gap-3 bg-white p-3.5 rounded-[20px] shadow-sm border border-slate-100 active:bg-slate-50 transition-colors">
                <div className="w-10 h-10 bg-[#24439A]/10 rounded-full flex items-center justify-center text-[#24439A] shrink-0">
                  <service.icon className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-[14px] font-semibold text-[#101828] text-left leading-tight">{service.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Travel Tools */}
        <section className="-mx-5 overflow-hidden">
          <div className="px-5 mb-4 flex justify-between items-end">
            <h4 className="text-[18px] font-bold text-[#101828]">Travel Tools</h4>
            <span className="text-[#24439A] text-sm font-semibold uppercase tracking-wide">View All</span>
          </div>
          <div className="flex overflow-x-auto gap-4 px-5 pb-4 snap-x hide-scrollbar">
            {[
              { icon: Calculator, title: 'Currency Converter', desc: 'Live rates for your destination' },
              { icon: CheckSquare, title: 'Travel Checklist', desc: 'Never forget the essentials' },
              { icon: Wallet, title: 'Document Wallet', desc: 'Secure access to your files' },
              { icon: Clock, title: 'Passport Reminder', desc: 'Get reminders before expiry' }
            ].map((tool, i) => (
              <div key={i} className="min-w-[240px] shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 snap-start flex gap-4 items-center">
                <div className="w-10 h-10 bg-[#24439A]/10 rounded-full flex items-center justify-center text-[#24439A] shrink-0">
                  <tool.icon className="w-5 h-5" />
                </div>
                <div>
                   <h5 className="font-semibold text-[#101828] text-[15px] mb-0.5">{tool.title}</h5>
                   <p className="text-[13px] text-[#667085] leading-tight">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Travel Deals */}
        <section className="-mx-5">
          <div className="px-5 mb-4 flex justify-between items-end">
            <h4 className="text-[18px] font-bold text-[#101828]">Travel Deals</h4>
            <span className="text-[#24439A] text-sm font-semibold uppercase tracking-wide">View All</span>
          </div>
          <div className="flex overflow-x-auto gap-4 px-5 pb-4 snap-x hide-scrollbar">
            {[
              { img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop', title: 'Dubai City Break', price: '₹45,000' },
              { img: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop', title: 'Maldives Paradise', price: '₹85,000' },
              { img: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&h=400&fit=crop', title: 'Singapore Explorer', price: '₹55,000' }
            ].map((deal, i) => (
              <div key={i} className="w-64 shrink-0 bg-white rounded-[20px] shadow-sm border border-slate-100 overflow-hidden snap-start flex flex-col">
                <div className="h-32 relative">
                  <img src={deal.img} alt={deal.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-[#E5232A] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                    Member Offer
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h5 className="font-bold text-[#101828] text-[16px] mb-1">{deal.title}</h5>
                  <p className="text-[13px] font-medium text-[#667085] mb-4">Starting from <span className="font-bold text-[#24439A]">{deal.price}</span></p>
                  <button className="mt-auto w-full bg-[#F5F7FB] text-[#24439A] font-semibold py-2.5 rounded-xl text-[14px] transition-colors">
                    View Deal
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Haj / Umrah */}
        <section className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100">
          <div className="relative h-32">
             <img src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=600&q=80" alt="Mecca" className="w-full h-full object-cover opacity-90" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
             <h4 className="absolute bottom-4 left-4 text-[20px] font-bold text-white">Begin Your Sacred Journey</h4>
          </div>
          <div className="p-5">
            <p className="text-[#667085] text-[14px] mb-4 leading-relaxed">Haj & Umrah assistance with carefully planned packages and dedicated support.</p>
            <div className="flex gap-3">
              <button className="flex-1 bg-[#24439A] text-white font-semibold py-3 rounded-xl text-[14px] shadow-sm">Explore</button>
              <button className="flex-1 border border-[#24439A]/20 bg-[#F5F7FB] text-[#24439A] font-semibold py-3 rounded-xl text-[14px]">Packages</button>
            </div>
          </div>
        </section>

        {/* MS World Travel Club */}
        <section className="bg-white rounded-[24px] p-6 shadow-md border-2 border-[#24439A]/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#24439A]/5 rounded-bl-[100px] -z-0"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#24439A] rounded-xl flex items-center justify-center text-white text-[18px] font-black italic">
                W
              </div>
              <div>
                <h4 className="text-[18px] font-bold text-[#101828]">MS World Travel Club</h4>
                <p className="text-[12px] font-semibold text-[#667085]">Your Travel Companion</p>
              </div>
            </div>
            
            <div className="flex items-baseline gap-1 mb-5">
              <span className="text-[28px] font-bold text-[#101828]">₹500</span>
              <span className="text-[#667085] text-[14px] font-medium">/ Year</span>
            </div>
            
            <ul className="space-y-2.5 mb-6">
              {[
                'Member Travel Offers',
                'Travel Document Wallet',
                'Visa & Passport Reminders',
                'Trip Organizer',
                'Haj / Umrah Companion',
                'Travel Assistance'
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-2.5 text-[14px] font-medium text-[#101828]">
                  <div className="w-5 h-5 rounded-full bg-[#24439A]/10 flex items-center justify-center shrink-0">
                    <span className="text-[#24439A] text-[10px] font-bold">✓</span>
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
            
            <button className="w-full bg-[#24439A] text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm text-[15px]">
              Join Travel Club
            </button>
          </div>
        </section>

        {/* Popular Destinations */}
        <section className="-mx-5 mb-6">
          <div className="px-5 mb-4">
            <h4 className="text-[18px] font-bold text-[#101828]">Popular Destinations</h4>
          </div>
          <div className="flex overflow-x-auto gap-4 px-5 pb-4 snap-x hide-scrollbar">
            {[
              { name: 'Dubai', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=500&fit=crop' },
              { name: 'Saudi Arabia', img: 'https://images.unsplash.com/photo-1551041777-ed277b8dd348?w=400&h=500&fit=crop' },
              { name: 'Malaysia', img: 'https://images.unsplash.com/photo-1596422846543-74c6fc0e241e?w=400&h=500&fit=crop' },
              { name: 'Maldives', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&h=500&fit=crop' },
              { name: 'Singapore', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&h=500&fit=crop' },
              { name: 'Turkey', img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400&h=500&fit=crop' }
            ].map((dest, i) => (
              <div key={i} className="w-32 h-40 shrink-0 rounded-[20px] relative overflow-hidden snap-start group cursor-pointer shadow-sm">
                <img src={dest.img} alt={dest.name} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
                  <span className="text-white font-bold text-[14px]">{dest.name}</span>
                  <button className="text-[10px] text-white/90 font-medium uppercase tracking-wider text-left mt-0.5">Explore &rarr;</button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

