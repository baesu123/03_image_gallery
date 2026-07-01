import { useEffect, useState } from "react";
import ImageCard from "./components/ImageCard";
import ImageSearch from "./components/ImageSerach";

export default function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsloading] = useState(true);
  const [term, setTerm] = useState("tokyo");

  useEffect(() => {
    fetch(
      `https://pixabay.com/api/?key=${import.meta.env.VITE_API_KEY}&q=${term}&lang=ko`,
    )
      .then((res) => res.json())
      .then((data) => setImages(data.hits))
      .catch((err) => console.log(err));
  }, [term]);
  return (
    <div className="container mx-auto my-7">
      <ImageSearch setTerm={setTerm} />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} setTerm={setTerm} />
        ))}
      </div>
    </div>
  );
}
