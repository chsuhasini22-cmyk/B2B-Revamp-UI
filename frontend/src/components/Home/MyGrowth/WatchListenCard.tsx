import React from "react";
import Image from "next/image";
import { IoShareOutline } from "react-icons/io5";

interface WatchListenItem {
  id: string;
  title: string;
  author: string;
  views: string;
  duration: string;
  imageUrl: string;
}

interface WatchListenCardProps {
  items: WatchListenItem[];
}

export default function WatchListenCard({ items }: WatchListenCardProps) {
  return (
    <div className="bg-white">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          Watch & Listen
        </h2>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer relative"
          >
            {/* Share button - top right */}
            <button className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
              <IoShareOutline className="w-4 h-4 text-gray-600" />
            </button>

            {/* Duration - bottom right */}
            <span className="absolute bottom-2 right-2 text-xs text-gray-500">
              {item.duration}
            </span>

            {/* Thumbnail */}
            <div className="relative w-20 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={item.imageUrl}
                alt={item.title}
                width={80}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pr-8">
              <h3 className="font-semibold text-gray-900 text-sm mb-1 truncate">
                {item.title}
              </h3>
              <p className="text-xs text-gray-600 mb-1">{item.author}</p>
              <p className="text-xs text-gray-500">{item.views}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
