import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Events() {
  const events = [
    {
      id: 1,
      title: "Culinary Masterclass with Chef Isabella Rossi",
      date: "July 25, 2025",
      location: "The Grand Ballroom",
      description: "Join renowned Chef Isabella Rossi for an exclusive masterclass on Italian cuisine. Learn to prepare classic dishes with a modern twist.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpxSyb105bqjehZN6I8MOUYx0ifIFxyDoT5VdYJI1myE4u1kuyStzgcd7E6-8g610dgtdNdVNr2NMuOMsZ-X5TLbzscX1ePqwloJkZ7OHuS_p2ef6Di0APnSxKSybqylX6f69ESR-3PCb18nJzTBDHosU91MSn-59o48X1__KuPfzuB9w_c0tWVEcn6gySU8L8HCCG8kZoUzpf-BWZvjQUonwrpNIYcvOk9IJ-dMyvyoDuVQyvlvZ8pX71LkNvYKoxBUDvkYqHQZU"
    },
    {
      id: 2,
      title: "Wine & Cheese Pairing Evening",
      date: "August 5, 2025",
      location: "The Vineyard",
      description: "Indulge in an evening of exquisite wine and cheese pairings, guided by sommelier Thomas Dubois. Discover the perfect combinations for your palate.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxxIJIPSp7X83z_1br7j9C7Vu83h1wU6_MFxqEStjJw11Dutj2gh1yjofb9hK680i07KBtmbdVeF95ql7g5k5C8C8rDZpatAnD3xONoM-qC6ggfNwB-A7PHql8I4i-che3Og_-N-0CLkLYxB0Te0hpt-DvUr0b22vpGEUS0tZ1x_MIJS0dovlRy4aZmqzfA3hv1sMmatt82gWveHfTLITe3i5UatU34cf5lpT06-uf6Kpi4-zDEd-rd4xKUFK6tmWvcJKeHn4OvcY"
    },
    {
      id: 3,
      title: "Global Street Food Festival",
      date: "August 15-17, 2025",
      location: "City Park",
      description: "Experience the vibrant flavors of street food from around the world. Sample dishes from Mexico, Thailand, and more.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpSZinGYA9XTuops-YGsRiK1IDJjLv-XAuWM7J-mMkXUv9HU79BB1LJjoBpV-e30jcWIIxFaM_-8i36rcZkXgCIyiq3Z_85WSZrsveOc5P497x3wpPYefsGMO6tPeh4mlrojyIySuUIH3Lp7iUP3NsvsalL_lZgIb46WjxXogIWdJ2dNjE6PYmKfzuDErML8prshOagm0VzrHSLrR5PqA9n-MSvU4YnOBp9cqSfQB59Dtjct4-pb7ouHP5HqVGsXw2YzTQCN7vpbQ"
    },
    {
      id: 4,
      title: "Artisanal Baking Workshop",
      date: "September 1, 2025",
      location: "The Bakery Co-op",
      description: "Learn the art of artisanal baking with expert baker Clara Schmidt. Create delicious breads and pastries from scratch.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9kayE2dkXP4d-o_DPlwO-0lKRG3Xu_u07uGfG9ymBw1kyedMzsAkc8bjxw-YCQN4x28piltNrlwxLX3LpJ-6wxKxeD0n9FHfV4CiXj5WqMDGhriT52p-aF7wqEwYJB3GWpQeAq_vIr3zkCot4S4ID_afewV1c_p3Jq8rhdu9S-lgTnVYBX8_GXpVltxysMHW1CUcPwZP4OBZhJVJi7O31gAqghvplA2-1Mp65SaKAk8G4NFolxiLiCVaLgVjOe01CUmievA6Xx5k"
    },
    {
      id: 5,
      title: "Cocktail Mixology Class",
      date: "September 12, 2025",
      location: "The Speakeasy",
      description: "Master the craft of cocktail making with mixologist Ethan Carter. Learn to create classic cocktails and innovative new recipes.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoaw1JUtZu8zsAO-glixG_qUzTQbJRhr687kiWsjhBjIn-afqbvwgh0NqFBhCVs_N0dypTOUod9sgUCk8nIidKr_waqZw-9xYZDAMXM1CEURG67qN0pGEMg9abg3x2Dn5SEi3OJkfSNFkcqnPC2LgBAMDwyFpsqeKYxZaDTadW3UAEwg8peaGnD5fOoK7x1pj54WjLYnB8qyO_FjJKdWAbk6ScJ0dX-z0BN3lEsRPHjWakYMyMHHeCUPK-4dBKHxUYaHdgc45Z6eQ"
    }
  ];

  return (
    <div className="bg-[var(--dark-bg)] text-white min-h-screen">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
                Upcoming Events
              </h1>
              <p className="text-[#9eb7a8] text-base md:text-lg max-w-2xl mx-auto">
                Explore a variety of culinary experiences, from chef-led workshops to grand tasting events. 
                Find your perfect event and book your tickets today.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#29382f] pl-4 pr-3 hover:bg-[#34463a] transition-colors">
                <p className="text-white text-sm font-medium">Date</p>
                <span className="material-symbols-outlined text-base">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#29382f] pl-4 pr-3 hover:bg-[#34463a] transition-colors">
                <p className="text-white text-sm font-medium">Category</p>
                <span className="material-symbols-outlined text-base">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#29382f] pl-4 pr-3 hover:bg-[#34463a] transition-colors">
                <p className="text-white text-sm font-medium">Location</p>
                <span className="material-symbols-outlined text-base">expand_more</span>
              </button>
            </div>

            {/* Events Grid */}
            <div className="grid gap-8">
              {events.map((event) => (
                <div key={event.id} className="group grid grid-cols-1 md:grid-cols-3 items-center gap-6 md:gap-8 bg-[#1a241f] p-6 rounded-2xl border border-transparent hover:border-[#36e27b]/30 transition-all duration-300">
                  <div 
                    className="md:col-span-1 h-56 md:h-full w-full bg-center bg-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundImage: `url("${event.image}")` }}
                  ></div>
                  <div className="md:col-span-2 flex flex-col gap-4">
                    <div>
                      <p className="text-sm text-[#9eb7a8] mb-1">{event.date} • {event.location}</p>
                      <h3 className="text-white text-xl font-bold leading-tight">{event.title}</h3>
                      <p className="text-[#9eb7a8] text-sm font-normal leading-normal mt-2">
                        {event.description}
                      </p>
                    </div>
                    <Link href="/tickets" className="flex items-center justify-center gap-2 rounded-full h-10 px-6 bg-[#36e27b] text-[#111714] text-sm font-bold leading-normal tracking-[-0.015em] transition-all duration-300 self-start hover:bg-[#2fbc68] shadow-lg shadow-[#36e27b]/20">
                      <span>Buy Tickets</span>
                      <span className="material-symbols-outlined transition-transform duration-300 hover:rotate-45">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
