import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Chefs() {
  const chefs = [
    {
      id: 1,
      name: "Chef Isabella Rossi",
      specialty: "Italian cuisine expert",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALlbbv05J5bIo9Wn39plix_ES631Lm1Avhy90L0YIRdmBEK1guSfJmuRO9JF0ntou1Kor-pkKPbPJ8mj7MdGwaZc9iA4GN_Wfh1SlTYtkpZXKXlg0TPOe1owataitG9jrtE9S7YYkp5RZ-mo6I2nCjFcKpsrP5rY6mRU0LjNxjhKoPleVPwLUgrzk4aCQEpo3of0MGS0XZWsOijTNHITuPOWtbaSTscHbYslAQMFtjwW-mfPrPmxns_MvibiuwXxAAlo9nGOebFM0",
      description: "With over 15 years of experience in traditional Italian cooking, Chef Rossi brings a passion for fresh, simple ingredients to every dish.",
      events: ["A Taste of Italy", "Pasta Perfection Workshop"]
    },
    {
      id: 2,
      name: "Chef Ricardo Alvarez",
      specialty: "Master of Latin flavors",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDefKNy7Yz5uCJ-dlXwPYXHZhaY7q2NzR7kDRHc8WilndXZs0yBglvgPqnz4wAhQY7BrW4JHJs75aMPCkGsW7BIAJpqKMqXaKxgpGprKK0RA5T0UJsuF7qpqf3mNzVGnwuogs6xQjiD9jF0RaWtt6yTOfTLop7MGsHC1fnp8nK7UPa2Viq0OX3DfjSEwmP5gKQj9R5EAgl6H-iBkpkM9gSWuDFTrClwsbxirGUdposkVuEdz55TuomC4psAU4oE-gwHwN8-TYVI1mU",
      description: "Chef Alvarez is renowned for his innovative approach to Latin American cuisine, blending traditional recipes with modern techniques.",
      events: ["Flavors of Latin America", "Ceviche Masterclass"]
    },
    {
      id: 3,
      name: "Chef Anya Petrova",
      specialty: "Specialist in Eastern European dishes",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8nUSBltNucI8FxBfPt3UEm4-6ppETcPW-b_15rtnlKRU9-jlrII5SYl9rM699sENr48pfKCyYE6U5iQGgfdHO_gxn_VkbhYRgb8r59IpbLwEC-klpYks4FREVuMlLplxHFpiA9dDNpdhz3vEj-GgPJdgDIB6_vjlm7--ioOr7bmOlrdjKqTmNS6YfLA8QJKpRVo24gqptY9Y80LtapFIwoWdAFT71s2KWeb62QOXhMRoQ8K1tWiq50Z6dRiBEAzcFjd_q4OX33gI",
      description: "Chef Petrova shares the rich, comforting flavors of her heritage, creating hearty and soulful Eastern European meals.",
      events: ["Eastern European Delights", "Goulash & Dumplings Night"]
    },
    {
      id: 4,
      name: "Chef Jean-Pierre Dubois",
      specialty: "French culinary artist",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3ntXmJ_eSkLmJgdCLfqBryvgIYK-sRp4xcKvAfuwp0AHrpd-djgbt525P23ERpblLGaSV9L4se5U-tqx0eNj0Z5S98XLeTXSxNNYHnPTDxVYHnvxCGXdOMCUNC6hUFDp3RFRW6C1RpAlKnVegZnwrA_LdUL9MG6wyH1zc1lAcZjP3T2BA7eS87rgWCj2xFyGXy2LG2Mqvy_jt5o6kw-Ey4Q_NkRyud39hthZKGJiqBpWvINrX0DOxUpZsTVywE_YkLnSaSELED6U",
      description: "A master of classical French technique, Chef Dubois creates elegant and refined dishes that are both timeless and innovative.",
      events: ["An Evening in Paris", "The Art of the Sauce"]
    },
    {
      id: 5,
      name: "Chef Sofia Bianchi",
      specialty: "Pastry chef extraordinaire",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw0m-ZpE4-mPIS0U4saQvF9hIUfaUl_9aVCgStdlOpAG8atGlZn-JtUYH_lwCS-TI2nHYyBUz2-FVzVywXPeKr6FxMbcnJ2GO0_HV1oE9o6DXy1tAjXOQduyn3j1q4Rr5TXHXLs7ULG7z0p8PkdJUFJZARz0xkmCncS107N7Pu4ThM-j0oaHXvfRmFyUAKGjlPMcXi3w69vawwqwlcS2C5QdnPH4FcjgAOxhqdvub_LoUyi8XqfPqogjiLvFSS_TeSYHv9G_5AH1s",
      description: "Chef Bianchi's creations are a feast for the eyes and the palate. She is a true artist in the world of desserts and pastries.",
      events: ["Sweet Sensations", "Mastering Macarons"]
    },
    {
      id: 6,
      name: "Chef Marcus Cole",
      specialty: "American fusion innovator",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHg0H3O1elEcUf5QuDb2tzLqBK3XxP_1lxCdTOOxdYk_VlSiQnQuyIgj45h8txmB4AN4rWzJPy9ukeb2x9rsmTMkav5-ip73PMfaJBsWYYTtSpd2tPiqlr9AOn1iGbijRLnYUW6_b07Ebh8HarGLI5CXus2Xa1FzmpFJDJ5gpcEqZnECmGgeme8F-gI_YiSz1hID2ka92sIwsnALjZXyoz8wRHWuAEBRxsL0koTafw8gyDbU2hSAbugTwToFWUnLkXEf9xJwBrUG8",
      description: "Chef Cole is at the forefront of American fusion cuisine, creating bold and exciting dishes that challenge culinary norms.",
      events: ["American Fusion Feast", "Global Grilling"]
    }
  ];

  const featuredEvents = [
    {
      id: 1,
      title: "A Taste of Italy",
      description: "Join Chef Isabella Rossi for an evening of classic Italian dishes, featuring handmade pasta and regional specialties.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd4vX7iOCtuZH0cXGbgALjxRRFjkVlNKscqqXg7jkMXMgnAuUejQcRyi-KbwljDE27pgN9xE9pVN5zgbhbqrSkLA7oKf1ZipqoLGGWvfBFaWHNqqsDLW5WDd5b_gyPnmTjI55wwkdN_kzKd3lz-lb6hZpU_Vp-DqjIo-OmIY870mkNHH7as3IRZw5pERKJ-GrU4LRCOkLJHNA-b3d5D1Sjf6YkaAdv0WUOFCUswa9y4HsNPIBcEm0SN5by5FK30phOYnRtqXszIXI"
    },
    {
      id: 2,
      title: "Flavors of Latin America",
      description: "Chef Ricardo Alvarez presents a vibrant menu showcasing the diverse flavors of Latin America, from spicy ceviche to rich mole.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFyXITS2XgcuQxSBdnMEffJMWgyR_Fedx05BQpSjxkJDsZeIw8OOKos7kxe2Q7Esju8DPIpLR6K8wHFc4RcGPrbINqEU5MRLr93YG0SpajZXOVaIWAdyhkj0iodoGVfkr8P04PMLCCTWWTMnXlNsb1iCfmQR7a6tOGBra6_9LSWIFYHqx-uGoIdtatm5wNZW8DKeTTiUIHguVM2xfeSSXaMKX1jYj2AlXKzIJSaAHpOW6KvUNE42vAnULPzxoStXUO5ZBTLaIZHPo"
    }
  ];

  return (
    <div className="bg-[#111714] text-white min-h-screen">
      <Header />
      
      <main className="flex-1 px-4 py-12 md:px-6 lg:px-8 pt-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-12 text-center text-4xl font-bold tracking-tight sm:text-5xl">
            Meet Our Culinary Artists
          </h1>

          {/* Chefs Grid */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-20">
            {chefs.map((chef) => (
              <div key={chef.id} className="chef-card group cursor-pointer overflow-hidden rounded-lg bg-[#1c2620]">
                <div className="relative">
                  <div 
                    className="h-64 w-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url("${chef.image}")` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 p-4">
                    <h3 className="text-xl font-bold">{chef.name}</h3>
                    <p className="text-sm text-[#9eb7a8]">{chef.specialty}</p>
                  </div>
                </div>
                <div className="details p-4">
                  <p className="mb-4 text-sm text-[#9eb7a8]">{chef.description}</p>
                  <h4 className="mb-2 font-semibold">Participated Events:</h4>
                  <ul className="list-disc pl-5 text-sm text-[#9eb7a8]">
                    {chef.events.map((event, index) => (
                      <li key={index}>{event}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Events Section */}
          <h2 className="mb-12 text-center text-4xl font-bold tracking-tight sm:text-5xl">
            Featured Events
          </h2>
          <div className="space-y-12">
            {featuredEvents.map((event, index) => (
              <div key={event.id} className={`grid grid-cols-1 items-center gap-8 rounded-lg bg-[#1c2620] p-6 md:grid-cols-2 md:p-8`}>
                <div className={index % 2 === 0 ? "order-2 md:order-1" : "order-2"}>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary-color)]">
                    Event {event.id}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">{event.title}</h3>
                  <p className="mt-4 text-[#9eb7a8]">{event.description}</p>
                  <Link href="/events" className="mt-6 flex items-center gap-2 rounded-full bg-[var(--primary-color)] px-6 py-3 text-sm font-bold text-black transition-transform hover:scale-105">
                    <span>View Details</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                </div>
                <div 
                  className={`${index % 2 === 0 ? "order-1 md:order-2" : "order-1"} h-64 w-full rounded-lg bg-cover bg-center bg-no-repeat md:h-80`}
                  style={{ backgroundImage: `url("${event.image}")` }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
