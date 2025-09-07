import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-[var(--dark-bg)] text-white">
      <div className="relative flex size-full min-h-screen flex-col overflow-x-hidden">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section 
            className="hero-section flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat" 
            style={{
              backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBLvyqM81Ry6EQManXDyoehSJKJzLtgxzAryB6KR-ItyJPDrrxxUK0bPp7Qt2Y6MLasiwGFb83e3lJepuAIialnSA4JWq-3vSylnXHK2zgES_Tb0cl3F9mJ_RLw3HLQvKcXyn4Erx-ldS13XIFuEGuotMuu3l8RXRp85BGlRv7YFuUWWFXzHYIickQF8A-EstAUenfQyZQqYfEJjqlZ-B2OzBotey55LwdEjvigqRbX0U79fWxlPfJDD7ooTuvDkGny9Thatf9cSEA")'
            }}
          >
            <div className="text-center px-4">
              <h1 className="font-serif text-5xl md:text-7xl font-black tracking-tight text-white mb-4">
                Experience the Flavors of the World
              </h1>
              <p className="text-[var(--text-light)] text-lg md:text-xl max-w-3xl mx-auto mb-8">
                Join us for a culinary journey featuring renowned chefs, exquisite dishes, and unforgettable experiences.
              </p>
              <Link href="/tickets" className="cta-button flex min-w-[120px] mx-auto items-center justify-center rounded-full h-12 px-8 bg-[var(--primary-color)] text-[var(--dark-bg)] text-base font-bold tracking-wider">
                <span>Get Your Tickets</span>
              </Link>
            </div>
          </section>

          {/* Featured Events Section */}
          <section className="py-20 px-4 sm:px-10">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-serif text-4xl font-bold text-center mb-12 fade-in">Featured Events</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
                {/* Event Card 1 */}
                <div className="event-card bg-[var(--card-bg)] rounded-xl overflow-hidden group scale-on-hover shimmer-effect">
                  <div 
                    className="h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDJni74XqsN7le1nThQPbuMGmlLM_GBSPyAHkgOVe-eJbuZAT-UEnmn2AFFkacgV-aKth0s2R-QwAciDGDVdeqz8-q6MobjZylbi7SwN23V50kGrtBFl76PT0bdi2n2PneckrOqNodqwpL5CmLGHa2dre0jyTr5AhEdAmWNs3Ce9HmMCHnFrHGxOOW-HJOCskHTNcgs8Wc15zrZGZfNh1SwEN06hwkHuy0WYMhNSQuQjDHfw4aO4WEW2CDejOfOGfaF8ZAt49RbjVY")'
                    }}
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--primary-color)] transition-colors">Gourmet Tasting</h3>
                    <p className="text-[var(--text-muted)] text-sm mb-4">
                      Indulge in a curated tasting menu by Chef Isabella Rossi.
                    </p>
                    <Link href="/events" className="inline-flex items-center gap-2 text-[var(--primary-color)] font-medium text-sm hover:gap-3 transition-all duration-300">
                      View Details 
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                </div>

                {/* Event Card 2 */}
                <div className="event-card bg-[var(--card-bg)] rounded-xl overflow-hidden group scale-on-hover shimmer-effect">
                  <div 
                    className="h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBioieBkhbsmU5inVDUTWIVfn8ZujFhaGeH5SdSUSBdkAc8r7pgSFYq81YJUlvRw9bVpDc91MNsyJfjniTkYEwF6q4z7NqbxCKmhcSqO9l-shgX9Yfuq7UKg7CbY-nrPX6uAlM8EZ0U6THxd3eY5B2CSRaiDINzsMc8tjJ0Uvv0YuNzaIywD-Pf3x-3KhcPtBjPqH0wrRkToX6RFXOjgZvwgw2GknXg6bPBjIDPB25fMo2JeNTKH1sgdRB_Ec7bcn_-6ywAmHjAgoY")'
                    }}
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--primary-color)] transition-colors">Wine & Cheese Pairing</h3>
                    <p className="text-[var(--text-muted)] text-sm mb-4">
                      Discover the perfect pairings with sommelier Jean-Pierre Dubois.
                    </p>
                    <Link href="/events" className="inline-flex items-center gap-2 text-[var(--primary-color)] font-medium text-sm hover:gap-3 transition-all duration-300">
                      View Details 
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                </div>

                {/* Event Card 3 */}
                <div className="event-card bg-[var(--card-bg)] rounded-xl overflow-hidden group scale-on-hover shimmer-effect">
                  <div 
                    className="h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAgVzcQQ3MFR-Xx9hR2oELQPUi5ifPni4iokXN3bLVxu2gvbbl9J7gQQ4QoawGv6VGqNbEcflgaAKq5hX-jNiJQ9ZfpsSHqPX2I_RxcblGg6w8nee3EeC4wsIstpOAS1xqWiNjWlnwReJ8tAfCXYI6icQNN22-8k66Nh50sd7ONDaiST3VqYNZL2E2kvRI5Nkpig1z1mBwHFZyshqm5lTCrumQ_fjBJ13AjqCKcdi4_d0TMXT54KMsc98vaD5jw_mr-bfX5M52ap08")'
                    }}
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--primary-color)] transition-colors">Cooking Masterclass</h3>
                    <p className="text-[var(--text-muted)] text-sm mb-4">
                      Learn the art of Italian cuisine with Chef Marco Bianchi.
                    </p>
                    <Link href="/events" className="inline-flex items-center gap-2 text-[var(--primary-color)] font-medium text-sm hover:gap-3 transition-all duration-300">
                      View Details 
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section 
            className="py-20 bg-cover bg-center" 
            style={{
              backgroundImage: 'linear-gradient(to top, rgba(17, 23, 20, 1) 0%, rgba(17, 23, 20, 0.8) 50%, rgba(17, 23, 20, 1) 100%), url("https://images.unsplash.com/photo-1515003197210-90cd718cf35b?q=80&w=2070&auto=format&fit=crop")'
            }}
          >
            <div className="max-w-4xl mx-auto text-center px-4">
              <h2 className="font-serif text-4xl font-bold mb-4">Don&apos;t Miss Out!</h2>
              <p className="text-[var(--text-light)] text-lg mb-8">
                Secure your spot at the most anticipated culinary event of the year.
              </p>
              <Link href="/tickets" className="cta-button flex min-w-[120px] mx-auto items-center justify-center rounded-full h-12 px-8 bg-[var(--primary-color)] text-[var(--dark-bg)] text-base font-bold tracking-wider">
                <span>Buy Tickets Now</span>
              </Link>
        </div>
          </section>
      </main>

        <Footer />
      </div>
    </div>
  );
}
