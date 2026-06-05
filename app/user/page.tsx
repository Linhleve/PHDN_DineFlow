// app/user/page.tsx
import Image from "next/image"
import Link from "next/link"
import { Utensils, Globe, Wine } from "lucide-react"

export default function UserHomePage() {
  return (
    <div className="w-full bg-white text-gray-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[85vh] flex flex-col items-center justify-center text-center bg-black px-4">
        <div className="absolute inset-0 opacity-40 mix-blend-luminosity">
          <Image 
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1600" 
            alt="Fine Dining Art"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="relative z-10 max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <h1 className="text-4xl md:text-6xl font-normal text-white tracking-tight leading-none font-serif">
            Experience the Art of Fine Dining
          </h1>
          <p className="text-sm md:text-base text-gray-300 font-light max-w-xl mx-auto leading-relaxed">
            From farm to table, we craft every dish with passion and precision, elevating traditional culinary techniques into modern masterpieces.
          </p>
          <div className="pt-4">
            <Link 
              href="/user/menu" 
              className="inline-block bg-white text-gray-900 font-semibold px-8 py-3 text-sm border hover:bg-gray-100 transition-colors shadow-sm"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="container max-w-[1200px] mx-auto py-16 px-6 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-gray-400 uppercase block">Since 1994</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Our Story</h2>
            <p className="text-sm text-gray-600 leading-relaxed font-light">
              Rooted in a legacy of culinary excellence, Gourmet Bites was founded on the principle that food should be an immersive experience. Our heritage blends classic European techniques with bold, local ingredients sourced directly from sustainable family farms.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed font-light">
              Every plate is a canvas where our chefs manifest their dedication to precision. We don't just serve meals; we orchestrate moments of gastronomic discovery for the discerning palate.
            </p>
            <div className="pt-2 border-t border-gray-100">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Chef De Cuisine</span>
              <span className="text-sm font-semibold text-gray-800">Marcus Vane</span>
            </div>
          </div>

          <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800" 
              alt="Kitchen Excellence"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-[#0f172a] text-white p-6 max-w-[240px]">
              <span className="text-xl font-bold block">30+ Years</span>
              <span className="text-xs text-gray-400 uppercase tracking-wider block mt-1">Culinary Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS COUNTER SECTION */}
      <section className="container max-w-[1200px] mx-auto py-12 px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x md:divide-gray-100 border-t border-b mb-12">
        <div>
          <span className="text-2xl font-black text-gray-900 block">12</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mt-1">Michelin Stars</span>
        </div>
        <div>
          <span className="text-2xl font-black text-gray-900 block">100%</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mt-1">Farm Sourced</span>
        </div>
        <div>
          <span className="text-2xl font-black text-gray-900 block">24k</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mt-1">Guests Served</span>
        </div>
        <div>
          <span className="text-2xl font-black text-gray-900 block">18</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mt-1">Master Chefs</span>
        </div>
      </section>

    </div>
  )
};