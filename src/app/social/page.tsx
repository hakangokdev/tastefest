'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Social() {
  const [activeTab, setActiveTab] = useState('instagram');

  const instagramPosts = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA-b9PgG6Wb92SPyUG3-2K1SPcNCVV1Xl3xiC1h0ozqUyVC4Qt_esyzuUVd_RHmOhiWzsIIDZZtURFFpjB94vZ0OF7j1af2wZIIZaq_1V4VdtndVavyDXQ0oAaM3qALk_1Mv2QJXo0lLMgTInPPAtPvT5E8nikqQV_eGMUtCYHKqQF51jD5rWWSng3VTH-TOGlLO6doQUZkoiZLbvju7fXtUjnVamX-HseVm9OJ4K75HeAnIt8gYJPQ_ZNzEzdrnITwUTJujJyrhXE",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAd0kh60bAAieWo7gnLKOrmW3tKNJURjsPFVNVXictXZM0-GAdvmTiY6o66B54rfb1RGBZ5OlzyQyXz-fuqMgBiUhHGkxu8o02X2-zwRe81Hdynm5JkJFSz9N6euBeBB5p8hv6AVDuy-HPygXutqmM5iFFfZxfRheUrRC6v3BoS3eWxeSZyfH0zfOdJLskxeGUC0xuSN75oyXc6D46oUA0HBeKsHzH7wMF97TqP6x4gD-AUWpwZKlINDXbeom8KpKG3byk23Gw52Hk",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC00_knGKv01VM5d9U6fMUUs4ZQPnuSQeijLe1BCuHBpuE5JjVXylmLlhTeCGlzLQuA-7Xsb629AXHaVFXMSWroJP029MSedIB4t-PuApruA8n0agf4QUuJWvtBMxXzVNrgrZqTj0dW9vUnQ9St9Of-lANZCrcfPY6E-C0Uqw0SsTWEIJBFVmLt9CEg8Ul_JFg4U_mtXeUM7b-UtsMk1EoVgvbA5sXBxLRETUYDmPK79vq56-5hi12keKZs-i64093fnsThBhlHimc",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCg0Wzfkp1_F-l3_-mAYK_YKJaT4l_HCGg9aSIx-lWUtTMTdzuGAcw3ws7fRYGPrhq2pQQE6s-EPtPN5tgViEA7_YNKV9a24t-wd0p2gjeW-xShD_sBnDMQqMr8LUnIrx1_6wtHuyxqdNwzAt62NkbbRacVStMstAqpYRQC0XUosBGjhIZE2GBwNxwVYOzatBCYqedLRYi23523mwJi5egIA-xM1UhzcE0ZzjQgboOLErYHdTCC17hB6YAUESO-gybuHfM_fqe0pK0",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDYbY9n_V0aq0da2Mvk_k_OeBcItrigGpNjBk8tDmROErG-ILn0l7dEKd1SE2QfU4UIj6bUKTKDXm9XCjMiiWccIAMfij5eRa8CtZ6KhT0p5u3yJeE-KMPxTDl1e3C47i7XfPn7FX-mN5B0R6oEtUrG6O6GdK_7SPtoYV1UOctDrGbLhzC8k-FeorjA3hJqUb6GK5X5e2DhBbSTf6at80Dk5DIfHppBit6pebemjyyd0eIqjXF8gXDKlaSBKlgmagDMwmhksRt4QbI",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC5uqvSxs7vSJjwv2E3mDRN-yiF06a-aTi6WQK4y5fNoRKh5Uun64enSC4kMxCsvQpotwm1H1TF590cItAy-HAcvwwx_XHXY7DRL098Q0lrrny8qsCIEKDenKI-USYrKT4P8kuqDZ2-RVLdHXwlpVVTTP8RYTwgVZN1I65VAF3qxnyD0HZhVuHyw9FLLaNcu9uJuCu4im8N1_E2n4yrPaEMNXXWOz-12Hp9NHQ2lF48gkg4EUKSqMLXukEjjZtEoYQ222KQDRqmoEk",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDfC4_nMvCJ8MXxny4yodnlACV2zHl29f3dMULOdEW0tmDDqRgMS05k9_iYNFeXAukvrayBQypgF2P60YyjVgVefAWl6aGhg-2gAVpo6dP5GFUckrOd99Bnhg4nBrQ1P2cM4h02QEM47ZoRca5r6fRr976GJEyOh70dPK2uhw0j499FGkV38RHY_CpFvoEWx54RTTwm9VTcOWEgs4o0N0kSfU9nGBOX1UMcVug9jCxB_bL6T5Dut1N_kdRvdpQTqbmbjYRvSTWDNeQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDf4w7FK9dssCqIl_t3-Qa7IV_dSl2V1cePyPG1PmlJo-mG02QZvKnjqmcoF7ZmA4PbkoUVcSToKdl0_Vq-D6i1byXOAq0LCa_aUBLfetgNFvtTSKGMjZOkUoDJ2PEzx5LdDk_Cm4mwa4AuVOa6TQtaOPj9XXi3IVNE2ep3wCXZjd3rhhIk-EFIvG5kHGE6Z86iwqMT0kcUQlt7UNTMTGwMiaZiw8JQV4ZuEMkRjw2tWsJgqZAWVXnwd9d7xyQy_PuwnJ2-S1AkYVE"
  ];

  const twitterPosts = [
    {
      id: 1,
      text: "Just tasted the most amazing truffle pasta at #CulinaryFest! An explosion of flavors. Can't wait to see what's next! 🍝 #FoodieHeaven",
      user: "@FoodExplorer",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6LInZEHf_xJBboLtmuDw79F_8eGLVV6qer4PhqEPga3j-cHoS00bhkO_NNpBYtAZ0oVyDGvfr-brcawpQs10_pHpGqNa7qtPu11ujQTWn3iG8oFlpUl3ygE1LYyRYKdB-t2M1AWIRyKEmo-jDtARN5gpelmm0BRn_3hHO2RXEMxrVrLnIFajN0TkamnnyVbwfvQ9mDqktGLlTw9M0S2XrwignZaXlgai6yEbqrdxl9naOtxcACg3n_Gsp4ssYunvnIHXWaM7xQcw"
    },
    {
      id: 2,
      text: "The celebrity chef demo was incredible! Learned so many new techniques. This festival is a must for any food lover. #CulinaryArts #ChefLife",
      user: "@GourmetJourneys",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuHBya_k9S59D0LBYPHKz69stHvnkiu7e7aQXHFukBQbBmvMb70JGCB18e2p4Yrsa-BDOExWsqK9FVQq69bE3m2PxpZUmZnDAcx0JGiVuJXBggRq733iBey0-yOpvLR1AJYJAw7YE5l7d0sAMIfpqTz_0DG_Z15_ceZT2mvgnYnIeRbf7Vi5OQ9Ulo4qiDWOxLAIwz3kkuNH8gAXfMSXf6yd0zzmpIWsxbaL-HiiZy4CKnTNL7fKjuSliDoTTNFlacCeskX1iD1a0"
    },
    {
      id: 3,
      text: "So many amazing street food stalls! The variety is insane. Currently enjoying some delicious bao buns. 🤤 #StreetFood #CulinaryFest",
      user: "@TasteTheWorld",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvbZ1VxidZR_vXu0siwa_Hjx3HxN013CacBSMIa86AicwLCtHs4jRg2B5gtopYZn8nFnnEMkBEdr2WANaKbbWvyHnc380b_t_ZJJmvHkLptjxnZlmPPazZjJxL5F4f-xBWeG-BkM25LAewko97BMF31Q-VLiU_OPEBQUcQCfljjoFVMFiITai5UmUUL5lzkexAA6WYJe_usC5WdfEdYdvyMUKZSf0Yf_27e7UhOiKO5M_-BlLb2KPTuF6rvIzTti0clHTn5Bts7pE"
    }
  ];

  return (
    <div className="bg-[#111714] text-white min-h-screen">
      <Header />
      
      <main className="px-4 sm:px-6 lg:px-8 py-12 md:py-20 pt-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              #CulinaryFestVibes
            </h1>
            <p className="text-[#9eb7a8] text-lg max-w-3xl mx-auto">
              Stay connected with the latest updates and highlights from our festival community. 
              Follow us on social media for real-time event coverage, behind-the-scenes content, 
              and exclusive insights from chefs and attendees.
            </p>
          </div>

          <div>
            {/* Tab Navigation */}
            <div className="mb-8">
              <div className="flex justify-center border-b border-[#29382f]">
                <button 
                  className={`px-6 py-3 text-lg font-semibold border-b-2 transition-colors duration-300 ease-in-out ${
                    activeTab === 'instagram' 
                      ? 'border-[#36e27b] text-[#36e27b]' 
                      : 'border-transparent text-[#9eb7a8] hover:text-white'
                  }`}
                  onClick={() => setActiveTab('instagram')}
                >
                  Instagram
                </button>
                <button 
                  className={`px-6 py-3 text-lg font-semibold border-b-2 transition-colors duration-300 ease-in-out ${
                    activeTab === 'twitter' 
                      ? 'border-[#36e27b] text-[#36e27b]' 
                      : 'border-transparent text-[#9eb7a8] hover:text-white'
                  }`}
                  onClick={() => setActiveTab('twitter')}
                >
                  Twitter
                </button>
              </div>
            </div>

            {/* Instagram Feed */}
            {activeTab === 'instagram' && (
              <div className="social-feed">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {instagramPosts.map((post, index) => (
                    <a key={index} className="group block overflow-hidden rounded-xl" href="#">
                      <div 
                        className="w-full h-0 pb-[100%] bg-cover bg-center transform transition-transform duration-300 ease-in-out group-hover:scale-105"
                        style={{ backgroundImage: `url("${post}")` }}
                      ></div>
                    </a>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <a 
                    className="inline-block bg-[#36e27b] text-black font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-colors duration-300" 
                    href="#"
                  >
                    View More on Instagram
                  </a>
                </div>
              </div>
            )}

            {/* Twitter Feed */}
            {activeTab === 'twitter' && (
              <div className="social-feed">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {twitterPosts.map((post) => (
                    <div key={post.id} className="bg-[#1a241e] rounded-xl p-6 flex flex-col">
                      <p className="text-[#9eb7a8] mb-4 flex-grow">{post.text}</p>
                      <div className="flex items-center mt-auto">
                        <img 
                          alt="User avatar" 
                          className="w-12 h-12 rounded-full mr-4" 
                          src={post.avatar}
                        />
                        <div>
                          <p className="font-bold text-white">{post.user}</p>
                          <a className="text-sm text-[#9eb7a8] hover:text-[#36e27b]" href="#">
                            View on Twitter
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <a 
                    className="inline-block bg-[#36e27b] text-black font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-colors duration-300" 
                    href="#"
                  >
                    View More on Twitter
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
