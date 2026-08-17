import { useState } from 'react';
import { Plane, Building2, FileText, ChevronRight, Search } from 'lucide-react';

export function TripsScreen() {
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');

  const trips = [
    {
      id: '1',
      destination: 'Dubai, UAE',
      status: 'upcoming',
      startDate: '12 Sep',
      endDate: '20 Sep',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
      features: [
        { icon: Plane, label: 'Flight', confirmed: true },
        { icon: Building2, label: 'Hotel', confirmed: true },
        { icon: FileText, label: 'Visa', confirmed: true },
      ]
    },
    {
      id: '2',
      destination: 'Makkah, KSA',
      status: 'completed',
      startDate: '01 Mar',
      endDate: '15 Mar',
      image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600&h=400&fit=crop',
      features: [
        { icon: Plane, label: 'Flight', confirmed: true },
        { icon: Building2, label: 'Hotel', confirmed: true },
        { icon: FileText, label: 'Visa', confirmed: true },
      ]
    }
  ];

  const filteredTrips = trips.filter(t => t.status === tab);

  return (
    <div className="flex flex-col">
      <header className="bg-white px-5 pt-12 pb-4 shadow-sm relative z-10">
        <h1 className="text-2xl font-bold text-[#101828] mb-6">My Trips</h1>
        <div className="flex bg-[#F5F7FB] rounded-xl p-1">
          <button
            onClick={() => setTab('upcoming')}
            className={`flex-1 py-2.5 text-[14px] font-semibold rounded-lg transition-colors ${
              tab === 'upcoming' ? 'bg-white text-[#24439A] shadow-sm' : 'text-[#667085] hover:text-[#101828]'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setTab('completed')}
            className={`flex-1 py-2.5 text-[14px] font-semibold rounded-lg transition-colors ${
              tab === 'completed' ? 'bg-white text-[#24439A] shadow-sm' : 'text-[#667085] hover:text-[#101828]'
            }`}
          >
            Completed
          </button>
        </div>
      </header>

      <main className="p-5">
        <div className="flex flex-col gap-6">
          {filteredTrips.map(trip => (
            <div key={trip.id} className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100 flex flex-col">
              <div className="h-40 relative">
                <img src={trip.image} alt={trip.destination} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-[#24439A] text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  {trip.startDate} – {trip.endDate}
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-[20px] font-bold text-[#101828]">{trip.destination}</h3>
                  <div className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                    {trip.status === 'upcoming' ? 'Confirmed' : 'Done'}
                  </div>
                </div>
                
                <div className="flex gap-4 mb-6">
                  {trip.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs font-medium text-[#101828]">
                      <feat.icon className="w-4 h-4 text-[#24439A]" />
                      {feat.label}
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-[#F5F7FB] border border-[#24439A]/10 text-[#24439A] font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                  View Trip <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          
          {filteredTrips.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[#F5F7FB] text-[#24439A]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plane className="w-10 h-10" />
              </div>
              <h3 className="text-[18px] font-bold text-[#101828] mb-2">No {tab} trips</h3>
              <p className="text-[14px] text-[#667085]">Looks like you don't have any {tab} trips right now.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
