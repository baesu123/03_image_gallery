import React from "react";

export default function ImageCard({ image, setTerm }) {
  const tags = image.tags.split(", ");
  return (
    <div className="max-w-sm mx-auto rounded overflow-hidden shadow-lg">
      <img src={image.largeImageURL} alt="" className="w-full" />
      <div className="px-6 py-4">
        <div className="font-bold text-purple-500 text-xl mb-2">
          📸Photo by {image.user}
        </div>
        <ul>
          <li>
            <strong>Views: </strong> {image.views}
          </li>
          <li>
            <strong>Downloads: </strong> {image.downloads}
          </li>
          <li>
            <strong>Likes: </strong> {image.likes}
          </li>
          <li>
            <strong>Link: </strong>
            <a
              href={image.pageURL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "blue" }}
            >
              🔗[바로가기]
            </a>
          </li>
        </ul>
      </div>
      <div className="flex flex-wrap gap-y-4 px-6 py-4">
        {tags.map((tag, idx) => (
          <span
            onClick={() => setTerm(tag)}
            key={idx}
            className="inline-block bg-gray-200 rounded-full px-3 py-1 text-xs font-semibold text-gray-700 mr-2 cursor-pointer"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
