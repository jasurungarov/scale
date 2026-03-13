/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [currentItem, setCurrentItem] = useState<string | null>(null);
  const [weights, setWeights] = useState<{ [key: string]: string }>({});
  const [arrow, setArrow] = useState(0);
  const [showInput, setShowInput] = useState(false);
  const [value, setValue] = useState("");

  const rotationMap: any = {
    "1": 45,
    "2": 10,
    "3": 35,
  };

  const handleDragStart = (id: string) => {
    setCurrentItem(id);
  };

  const handleDrop = () => {
    if (!currentItem) return;

    setArrow(rotationMap[currentItem]);

    setTimeout(() => {
      setShowInput(true);
    }, 500);
  };

  const saveWeight = () => {
    if (!currentItem) return;

    setWeights((prev) => ({
      ...prev,
      [currentItem]: value,
    }));

    setValue("");
    setShowInput(false);
    setArrow(0);
    setCurrentItem(null);
  };

  return (
    <>
    <div
      className="flex min-h-screen flex-col justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      <h1 className='text-black flex justify-center text-2xl'>Взвесь предметы и животных</h1>
      <main className="flex ml-25 w-full max-w-3xl flex-col items-center gap-10" >
        <div className="flex gap-10 mt-60">

          {["1", "2", "3"].map((id) => (
            <div
              key={id}
              draggable
              onDragStart={() => handleDragStart(id)}
              className="flex flex-col items-center cursor-grab"
            >
              <Image
                src={`/items/${id}.png`}
                alt="item"
                width={200}
                height={100}
              />

              <p className="text-xl text-black">
                {weights[id] && `${weights[id]} kg`}
              </p>
            </div>
          ))}

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="relative flex flex-col items-center"
          >
            <Image src="/scale/2.png" alt="" width={150} height={100}/>

            <Image
              src="/scale/1.png"
              alt=""
              width={150}
              height={100}
              className="absolute top-0 left-0"
            />

            <Image
              src="/scale/4.png"
              alt=""
              width={4}
              height={30}
              className="absolute top-8 origin-bottom transition-transform duration-500"
              style={{ transform: `rotate(${arrow}deg)` }}
            />

            <Image
              src="/scale/3.png"
              alt=""
              width={10}
              height={10}
              className="absolute top-16"
            />
          </div>
        </div>

        {showInput && (
          <div className="flex gap-2">

            <p className='text-black text-xl'>Сколько весит:</p>
            <input
              type="number"
              placeholder="kg"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="border px-3 py-1 w-15"
            />

            <button
              onClick={saveWeight}
              className=" text-black px-4 py-1 rounded"
            >
              OK
            </button>
          </div>
        )}
      </main>
    </div>
    </>
  );
}