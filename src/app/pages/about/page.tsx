"use client"
import * as React from "react";
import Image from "next/image";
export default function Page() {
    return(
        <div className="w-full flex items-center justify-center bg-yellow-500 mt-5 py-10">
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
                    className="rounded-xl shadow-lg"
                  />
                </div>
              </div>
            </div>
    )

}
