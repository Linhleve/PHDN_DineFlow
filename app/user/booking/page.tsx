// app/booking/page.tsx
import { Metadata } from "next"
import Image from "next/image"
import { BookingForm } from "@/features/user/booking/components/BookingForm"

export const metadata: Metadata = {
  title: "Reservations | Gourmet Bites",
  description: "Reserve your table for an ultra-fine luxury culinary journey.",
}

export default function BookingPage() {
  return (
    <div className="w-full bg-white text-gray-900 overflow-x-hidden min-h-screen">
      
      {/* SECTION 1: LUXURY HERO HEADER BANNER */}
      <section className="relative w-full h-[55vh] flex flex-col items-center justify-center text-center bg-black px-4">
        {/* Lớp nền ảnh nhà hàng mờ nghệ thuật */}
        <div className="absolute inset-0 opacity-40 mix-blend-luminosity">
          <Image 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1600" 
            alt="Restaurant Ambience"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        {/* Tiêu đề chính */}
        <div className="relative z-10 space-y-3 max-w-xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-normal text-white tracking-tight font-serif">
            Reserve Your Table
          </h1>
          <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
            Experience the intersection of tradition and innovation. Join us for a culinary journey curated by our master chefs.
          </p>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE RESERVATION 2-COLUMN BOX */}
      <section className="w-full px-4 md:px-8 bg-white pb-16">
        <BookingForm />
      </section>

      {/* SECTION 3: THE EXPERIENCE - ELEVATED DINING (Khối đĩa Scallop nghệ thuật) */}
      <section className="container max-w-[1000px] mx-auto py-12 px-6 border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Cột trái: Ảnh Scallop */}
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-50 shadow-md">
            <Image 
              src="https://images.unsplash.com/photo-1532636875304-0c8fe119ff9e?w=800" 
              alt="Elevated Dish Experience"
              fill
              className="object-cover"
            />
          </div>

          {/* Cột phải: Thông tin giới thiệu tinh hoa */}
          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block">The Experience</span>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Elevated Dining</h2>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              Our culinary team, led by Executive Chef Marcus Thorne, sources the finest seasonal ingredients to create a menu that bridges classical techniques with contemporary flair.
            </p>
            
            {/* Hộp chỉ số phụ */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="border-l-2 border-black pl-3">
                <span className="text-lg font-black text-gray-900 block">2 Michelin</span>
                <span className="text-[10px] text-gray-400 block font-medium">Star Rating</span>
              </div>
              <div className="border-l-2 border-black pl-3">
                <span className="text-lg font-black text-gray-900 block">500+</span>
                <span className="text-[10px] text-gray-400 block font-medium">Wine Labels</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
};
