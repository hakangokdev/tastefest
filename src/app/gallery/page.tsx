import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Gallery() {
  const photos = [
    {
      id: 1,
      title: "TasteFest 2023",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_z1DrDeA36Pebh10JFx4Ug1gB0MKoRJuyeaPsnmGw2kTzPQgcZjw_tE6rjzHpSnwrjJ_0qcG3NsyESWzC4HHwKp5ABT6vLDbUk28mrAbnJ61P877_j9nfpcb3Dqo2Om3OcF7sIuMDiZBi7dE6kfhjI_lS83eBnpyZD7XtixOZvKjfYVCGIYFKIHTB9SFyzpMI7CcYINTX0hGNebQn6nevQYgjq0BoJowvEGZr2zG-l0Vyb355E--DvjHTM-BEFUl0hXD2Uysm1RE"
    },
    {
      id: 2,
      title: "Summer Food Fair",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBN4aA_6tHGCth5mtJQLMBQBurJzqY0FftXbhHTdsGdYvhtcO8mRUmCLBIwhQMXpzYFJxRJBh3psXbU2ZzkgAmWavSrXOcT0dLTLSlWU3dB0zpGfFT87kAG5C4_DT8WX5UiilN7WqkVrtOQ_pZwAFhiexQKqzvKpxVFmTL2tjYmfqqUyyMwxXYxTgVNqzZ_rkwJ3pgqnD5Wnet0yXIiC3eU2220Tkewnj3K99cyz3v1RahpSaqI4taO3BZ2cksnG5vrkUMVmOqN024"
    },
    {
      id: 3,
      title: "Culinary Arts Workshop",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhX31rTpCYYJgEfYi6rVrOlcmcSU0C0OAzY-zVTGSL6vtsOAVE_VRrcEFLp80RcAQEdbIn2lMb3NECyGrqh_VGmOOu5arzEKVXpQLHxnUTpSKtnmgfvFwNOJ6BiUFwWT3ng5zcJMDeA2TTaO_6phhX3THhpBgZbDmCP9enfhesNFllVlZm_bmp2UxNGqqOxs7yUW5mwlvHgK8wbikJUOFBD8E-GLho2DzeJ8i2CLyxVeO7aNMQ0RjLJOFxIhEmBx2bXF2r_DUywa4"
    },
    {
      id: 4,
      title: "Wine & Cheese Tasting",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeg5C81IZIAtfqamLiJs3KQffiWadrMMEZuW8qiDxn0F2FiNj_QF8UoWbKqfiTJ5ZVaos8v4JuYwFviIDNyfeqnSIxiOJeDj-IOenKZt_KL13CIQJUbG1Gc2Jvzkp8jOt6X0ljs9Y7gSMUEkgQqeazgM2ZVpai2ICf-epZGV7eLPw5JDPvTbV8pFyza180uYTAwMnjtzS9YMCacHdkJ1j7gb8KoohhWz8HyVT24BaGgLGC2wIIzCTW4AQonIZNFvS5-k2YpvsYq1A"
    },
    {
      id: 5,
      title: "International Food Festival",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDv4DH_HCovFaEJocLLkh_fIPjzKLdumOVvA2r9DIQo-fxtE97IoIkYbdGCpMFx_6zPFzMAGwSMwLv8Ce9fou_J99mGg7PJekzBW4eYUj5c5xcPFN4_WBuKSfv4-LrZj3BP0-TKVrWS-C9EMvg5e4ZMLzEDFogQOxY8F7Xe3xS-625NIcRZv58vuvme54CBgTe9PGyuMJ2Vl7KD7uGdrtgNpwgQgXmTD89UJKw2CAJJKaVl4rFHhSe7jF7eZmdM_E-TglaTtC2eocY"
    },
    {
      id: 6,
      title: "Local Flavors",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUGGt7e_HyxGcdVP12PG9kVN-blqJAUkdg478Lgp9xDZoP6V-UYIQKfxuL38grxGWxS3PBRL-8KKNJZgb-X6mQLDKsFGejVlqvHuYoiK3VtTrhVuD_Nsu6iuA-7ckMEuIxNwvgaeRIpTENlgnuS0AmaARR1jXLl6oc2EBuU45tf08vY1JmV5xMCFHb3bXvcCta73BrIpKDnnYQWva-4fD8t6DRbP1IL_OIeZhcHv69CU4F16THJOx4IGluu1d1iyQ_Iml9OqEZSKc"
    }
  ];

  const videos = [
    {
      id: 1,
      title: "TasteFest 2023 Highlights",
      thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuBasU4kaxKbtqgSpUBK8rl-Aeh7HFqycS-ktQp5K8WgUCJqMYA_bK65CpvhIGD3LcHiRsJdt8vHs9ewQxeGI7AoUkOhACl7S9rFE_4J3zx4A3iR4fXyJy8fAfeAnhadzygM_FadZDEOSkkvyPU-eQW6S8PCqGLHyCKtOXKIyB6iKheLMNYJMWOuyTIsYc9O-64HggzWt-1q62tsmBe_9tFnmwNqsEwkCQmd9aP3fjLINvO26zpMjIX6sSI3aD81X9o24F1VpW35IH4"
    },
    {
      id: 2,
      title: "Chef's Table Experience",
      thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuClN_EhC1oVtd1Sxg_ptWkfE2vMG4c7yBfdGObVAt9IHsmJSvRBDQuLIa0ZHDP_9_4NFYTPO6VFKnr4QbI00mGIKedKVU7PMwfrWp0W0TwRpqTlYN6GxV9eVUCdYthYryRy4zWDrtG0kSR8wA_Z9LslT9NrDYKHIIU2F-K3LIGheKt4MI6aD_WBk2SRQnSd4LjmoY9_K68LRwR9ew6QpnPow1E1j0N6Ox4OJXBajDVB6MnphvaQW8eZNYDMpjHrOQhzxFdTbLk8tss"
    },
    {
      id: 3,
      title: "Behind the Scenes",
      thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-LsotFN2DbvdWRJmhs7THADUKCVo0sI6Vby0fLJhVdR1c74KriH9B60L0I26Fyp-sxXNp-dVMEpWK7If-6G_GP70jDfcSEuHK4w0agA-d7QE4ShZiCAgj_H4j9NvXPcIj1n4O_VMEfxFbwQkqzLAQA7ZteD7MAMb7Bie53J80L_Zjcu-yt0bQVL0g3JqKMz3HL0bE7CkpP9_9gi_06zjk0fLBSgAHuJU1G_u1vzgBM1AYcoZSJbNK15L-j0xijwcBrArxag-2M5w"
    }
  ];

  return (
    <div className="bg-[#111714] text-white min-h-screen">
      <Header />
      
      <main className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-16 pt-24">
        <div className="layout-content-container flex flex-col max-w-7xl flex-1">
          <div className="flex flex-wrap justify-between gap-6 p-4 mb-8 items-center">
            <div className="flex max-w-3xl flex-col gap-4">
              <h1 className="text-white tracking-tight text-5xl font-bold leading-tight">Gallery</h1>
              <p className="text-[#9eb7a8] text-lg font-normal leading-relaxed">
                Relive the magic of past TasteFest events through our curated collection of photos and videos. 
                Explore the vibrant atmosphere, culinary delights, and unforgettable moments captured at each festival.
              </p>
            </div>
            <button className="flex items-center justify-center gap-2 rounded-full h-12 px-6 bg-[#36e27b] text-black font-bold text-base leading-normal whitespace-nowrap">
              <span className="material-symbols-outlined">ios_share</span>
              Share Memories
            </button>
          </div>

          <div className="space-y-12">
            {/* Photos Section */}
            <div>
              <h2 className="text-white text-3xl font-bold leading-tight tracking-tight px-4 pb-6 pt-4">
                Photos
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 p-4">
                {photos.map((photo) => (
                  <div key={photo.id} className="group flex flex-col gap-4">
                    <div className="relative w-full overflow-hidden rounded-xl">
                      <div 
                        className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundImage: `url("${photo.image}")` }}
                      ></div>
                    </div>
                    <p className="text-white text-lg font-medium leading-normal">{photo.title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Videos Section */}
            <div>
              <h2 className="text-white text-3xl font-bold leading-tight tracking-tight px-4 pb-6 pt-4">
                Videos
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 p-4">
                {videos.map((video) => (
                  <div key={video.id} className="group relative flex flex-col gap-4">
                    <div className="relative w-full overflow-hidden rounded-xl">
                      <div 
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundImage: `url("${video.thumbnail}")` }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl">
                        <button className="flex items-center justify-center rounded-full h-16 w-16 bg-[#36e27b]/80 text-black">
                          <span className="material-symbols-outlined text-4xl">play_arrow</span>
                        </button>
                      </div>
                    </div>
                    <p className="text-white text-lg font-medium leading-normal">{video.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
