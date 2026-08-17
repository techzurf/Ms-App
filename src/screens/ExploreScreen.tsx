import { Search, Plane, Building2, Map as MapIcon, FileText, Crown, ChevronRight } from 'lucide-react';

export function ExploreScreen() {
  const categories = [
    { icon: Plane, label: 'Flights', color: 'bg-blue-50 text-blue-700' },
    { icon: Building2, label: 'Hotels', color: 'bg-indigo-50 text-indigo-700' },
    { icon: MapIcon, label: 'Tours', color: 'bg-teal-50 text-teal-700' },
    { icon: FileText, label: 'Visa', color: 'bg-purple-50 text-purple-700' },
    { icon: Crown, label: 'Haj / Umrah', color: 'bg-amber-50 text-amber-700' },
  ];

  const packages = [
    { title: 'Dubai Extravaganza', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop', price: '₹45,000' },
    { title: 'Maldives Honeymoon', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&h=400&fit=crop', price: '₹85,000' },
    { title: 'Swiss Alps Retreat', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&h=400&fit=crop', price: '₹120,000' },
  ];

  return (
    <div className="flex flex-col">
      <header className="bg-white px-5 pt-12 pb-4 shadow-sm z-10">
        <h1 className="text-2xl font-bold text-[#101828] mb-6">Explore</h1>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-[#667085]" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3.5 bg-[#F5F7FB] border-transparent rounded-xl text-[#101828] placeholder-[#667085] focus:bg-white focus:border-[#24439A] focus:ring-2 focus:ring-[#24439A]/20 text-sm transition-all"
            placeholder="Where do you want to go?"
          />
        </div>
      </header>

      <main>
        {/* Categories */}
        <section className="py-8 px-5">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[18px] font-bold text-[#101828]">Categories</h3>
          </div>
          <div className="flex overflow-x-auto gap-4 -mx-5 px-5 pb-2 hide-scrollbar">
            {categories.map((cat, i) => (
              <button key={i} className="flex flex-col items-center gap-2 shrink-0">
                <div className={`w-16 h-16 rounded-[20px] flex items-center justify-center ${cat.color}`}>
                  <cat.icon className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <span className="text-[12px] font-semibold text-[#101828]">{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Popular Packages */}
        <section className="px-5 pb-8">
          <div className="flex justify-between items-end mb-5">
            <h3 className="text-[18px] font-bold text-[#101828]">Popular Packages</h3>
            <button className="text-[13px] font-semibold text-[#24439A] flex items-center uppercase tracking-wide">
              See All <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {packages.map((pkg, i) => (
              <div key={i} className="bg-white rounded-[24px] p-3 flex gap-4 shadow-sm border border-slate-100 items-center">
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 py-1">
                  <h4 className="font-bold text-[#101828] text-[16px] mb-1">{pkg.title}</h4>
                  <p className="text-[13px] text-[#667085] mb-3">5 Days, 4 Nights</p>
                  <p className="text-[15px] font-bold text-[#24439A]">{pkg.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Travel Deals Grid */}
        <section className="px-5 pb-8">
          <div className="flex justify-between items-end mb-5">
            <h3 className="text-[18px] font-bold text-[#101828]">Weekend Getaways</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-[20px] p-2.5 shadow-sm border border-slate-100">
              <img src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400&h=300&fit=crop" className="w-full h-24 object-cover rounded-[14px] mb-3" />
              <h4 className="font-bold text-[14px] text-[#101828] px-1">Kashmir</h4>
              <p className="text-[12px] text-[#667085] px-1 mb-1">3 Days</p>
            </div>
            <div className="bg-white rounded-[20px] p-2.5 shadow-sm border border-slate-100">
              <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=300&fit=crop" className="w-full h-24 object-cover rounded-[14px] mb-3" />
              <h4 className="font-bold text-[14px] text-[#101828] px-1">Agra</h4>
              <p className="text-[12px] text-[#667085] px-1 mb-1">2 Days</p>
            </div>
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
