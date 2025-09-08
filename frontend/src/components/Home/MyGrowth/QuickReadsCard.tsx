import React from "react";
import Image from "next/image";
import { IoShareOutline } from "react-icons/io5";

interface QuickReadItem {
  id: string;
  title: string;
  description: string;
  author: string;
  pages: number;
  imageUrl: string;
}

interface QuickReadsCardProps {
  items: QuickReadItem[];
}

export default function QuickReadsCard({ items }: QuickReadsCardProps) {
  return (
    <div className="bg-white">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Quick Reads</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full"
          >
            {/* Image */}
            <div className="relative h-32 bg-gray-100">
              <Image
                src={item.imageUrl}
                alt={item.title}
                width={400}
                height={128}
                className="w-full h-full object-cover"
              />
              <button className="absolute top-2 right-2 p-1.5 cursor-pointer">
                <IoShareOutline className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 leading-tight">
                {item.title}
              </h3>
              <p className="text-xs text-gray-600 mb-3 line-clamp-3 leading-relaxed flex-grow">
                {item.description}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500 mt-auto">
                <span>Author: {item.author}</span>
                <span>{item.pages} pages</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
