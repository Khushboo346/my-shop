 "use client";
import Image from "next/image";
 import { Button } from "@/components/ui/button";
 import { ShoppingCart } from "lucide-react";
   import { useCart } from "@/app/cartcontext/CartContext";
 import { Card, CardContent } from "@/components/ui/card"
 import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import Link from "next/link";

export default function Page() {
  const { cartCount } = useCart();
  const img = [
    {
      img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=1600&auto=format&fit=crop&q=80",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1663850685051-ef8c3a8524ad?w=1600&auto=format&fit=crop&q=80",
    },
    {
      img: "https://media.istockphoto.com/id/1316145932/photo/table-top-view-of-spicy-food.webp?a=1&b=1&s=612x612&w=0&k=20&c=scseGeDCjSghwD2RELSaaT2Pn2NQz0gflEQ4BuiTSjs=",
    },
    {
      img: "https://images.unsplash.com/photo-1622115837997-90c89ae689f9?w=1600&auto=format&fit=crop&q=80",
    },
    {
      img: "https://images.unsplash.com/photo-1615719413546-198b25453f85?w=1600&auto=format&fit=crop&q=80",
    },
  ];
 const menu = [
  { img: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=500&auto=format&fit=crop&q=60",       name:"Burger", price:"80" },
  { img: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=500&auto=format&fit=crop&q=60",name:"franch fries", price:"120", },
  {img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=60",name:"dosa", price:"150",},
  { img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=60",name:"chap & mix roti", price:"200",},
  { img: "https://images.unsplash.com/photo-1543773495-2cd9248a5bda?w=500&auto=format&fit=crop&q=60",name:"pastri", price:"150",},
];
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % img.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [img.length]);

  return (
    <>
      <section>
        
        <div className="flex justify-center items-start">
          <nav className="bg-gray-800 w-full">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 items-center justify-between">
                <div className="flex-shrink-0 ml-5">
                  <Image
                    src="https://foodnation.ro/cdn/shop/files/Logo_FN_310x@2x.png?v=1656503381"
                    alt="Logo"
                    width={60}
                    height={60}
                  />
                </div>
                <div className="hidden sm:flex space-x-4">
                  <Link
                    href="/home"
                    className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium curser:pointer"
                  >
                    Home
                  </Link>
                  <Link href="/pages/about" className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    {" "}
                    About
                  </Link>
                  <Link href="/contect" className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Contact
                  </Link>
                  <Link href="/menu" className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Menu
                  </Link>
                  <Link href="/pages/login">
                    <Button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md">
                      Login
                    </Button>
                  </Link>
                   <div className="relative">
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white rounded-full px-2 py-0.5">
            {cartCount}
          </span>
        )}
              </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </section>
    <section className="w-full flex items-center justify-center bg-black mt-4">
      <main className="w-full overflow-hidden relative">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {img.map((item, index) => (
            <div key={index} className="w-full flex-shrink-0 relative">
              <img
                src={item.img}
                alt={`Slide ${index + 1}`}
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
            </div>
          ))}
        </div>
        <button
          onClick={() =>
            setCurrent((prev) => (prev - 1 + img.length) % img.length)
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-700 text-white p-3 rounded-full hover:bg-gray-900"
        >
          ❮
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % img.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-700 text-white p-3 rounded-full hover:bg-gray-900"
        >
          ❯
        </button>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {img.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === index ? "bg-blue-600 scale-125" : "bg-gray-400"
              }`}
            ></button>
          ))}
        </div>
      </main>
    </section>
    <section className="w-full flex items-center justify-center bg-yellow-500 mt-5 py-10">
      <div className="flex flex-row justify-between items-center max-w-6xl w-full px-6">
        <div className="text-black max-w-lg">
          <h1 className="text-4xl font-bold">Welcome to Food Nation</h1>
          <p className="mt-4 text-lg">
            Discover delicious meals and exceptional dining experiences with us.create a storefont minutesand take our food delivery bussiness to the next level.
          </p>
            <ul className="list-inside list-disc mt-4">
             <li> Local delivery.</li>
                  <li> Mobile Shopping and mobile management apps.</li>
                   <li> Accept order on social media.</li>
                    <li> Real-time order notifications.</li>
                     <li>Easy setup and 24/7 support.
                       No commission or hidden fees.</li>
                       </ul>
        </div>
        <div>
          <Image
            src="https://don16obqbay2c.cloudfront.net/wp-content/uploads/Food_Sell-1643633130.png"
            alt="Food Nation"
            width={500}
            height={500}
            className="rounded-xl shadow-lg"/>
        </div>
      </div>
    </section>
    <section className="w-full flex items-center justify-center bg-gray-200 mt-4 py-10">
      <div className="flex flex-col items-center max-w-6xl w-full px-6">
        <h1 className="text-4xl font-bold mb-6 text-center"> Our Services  </h1>
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent>
            {menu.map((item, index) => (
              <CarouselItem
                key={index}
                className="md:basis-1/2 lg:basis-1/3" >
                <div className="p-2">
                  <Card className="overflow-hidden rounded-xl shadow-lg">
                    <img
                      src={item.img}
                      alt={`Service ${index + 1}`}
                      className="w-full h-[300px] object-cover"/>
                     <CardContent className="p-4 text-center">
                      <h2 className="text-lg font-semibold">{item.name}</h2>
                      <p className="text-gray-600 mt-1">₹ {item.price}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
      </>
  );
}
