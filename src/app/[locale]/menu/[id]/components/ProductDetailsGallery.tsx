
import Image from "next/image";

interface ProductDetailsGalleryProps {
  image: string;
  alt: string;
  isNew?: boolean;
  newLabel: string;
}

const ProductDetailsGallery = ({
  image,
  alt,
  isNew,
  newLabel,
}: ProductDetailsGalleryProps) => {
  return (
    <div className="relative overflow-hidden rounded-lg bg-white shadow-xl ring-1 ring-black/5">
      <div className="relative h-52 md:h-80 w-full sm:h-40 lg:h-full">
        <Image src={image} alt={alt} fill className="object-cover" />
      </div>

      {isNew ? (
        <span className="absolute left-4 top-4 rounded-full bg-primary-500 px-4 py-2 text-xs font-semibold text-white shadow-lg">
          {newLabel}
        </span>
      ) : null}
    </div>
  );
};

export default ProductDetailsGallery;
