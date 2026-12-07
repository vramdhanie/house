import React, { useState, useEffect } from 'react';

interface ImageData {
  src: string;
  alt: string;
  caption: string;
}

const ImageGallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const images: ImageData[] = [
    {
      src: "/images/gallery/01-front-of-house.jpg",
      alt: "The front of the house with its enclosed two-car garage",
      caption: "Front of the house — enclosed 2-car garage with a remote roll-up door"
    },
    {
      src: "/images/gallery/02-driveway.jpg",
      alt: "Concrete driveway and front yard",
      caption: "Driveway with parking for several cars, behind a remote-controlled gate"
    },
    {
      src: "/images/gallery/03-entrance.jpg",
      alt: "Covered front entrance with a wrought iron door",
      caption: "Covered front entrance"
    },
    {
      src: "/images/gallery/04-garage.jpg",
      alt: "Inside the enclosed two-car garage",
      caption: "Enclosed 2-car garage, with storage shelving"
    },
    {
      src: "/images/gallery/05-side-gate.jpg",
      alt: "Side gate and high perimeter fence",
      caption: "Side gates and a high fence secure the backyard"
    },
    {
      src: "/images/gallery/06-entry.jpg",
      alt: "Entry foyer looking in from the front door",
      caption: "Entry foyer"
    },
    {
      src: "/images/gallery/07-open-plan.jpg",
      alt: "Open plan kitchen, dining and living area",
      caption: "Open plan — kitchen, dining and living in one space"
    },
    {
      src: "/images/gallery/08-living-area.jpg",
      alt: "Living area looking toward the shutters at the back of the house",
      caption: "Living area, looking toward the back of the house"
    },
    {
      src: "/images/gallery/09-kitchen.jpg",
      alt: "Kitchen with a island and pendant lighting",
      caption: "Kitchen — new cabinets, quartz counters and a 7-foot island with prep sink"
    },
    {
      src: "/images/gallery/10-kitchen-from-living.jpg",
      alt: "The kitchen seen from the living area",
      caption: "The kitchen seen from the living area"
    },
    {
      src: "/images/gallery/11-hallway.jpg",
      alt: "Hallway leading to the bedrooms",
      caption: "Hallway to the bedrooms"
    },
    {
      src: "/images/gallery/12-master-bedroom.jpg",
      alt: "Master bedroom with wood-look flooring",
      caption: "Master bedroom"
    },
    {
      src: "/images/gallery/13-master-bath.jpg",
      alt: "Master bathroom with dual sinks",
      caption: "Master bathroom — dual sinks, with a separate tub and shower"
    },
    {
      src: "/images/gallery/14-master-bath-tub.jpg",
      alt: "Master bathroom tub and glass shower",
      caption: "Master bathroom — tub and glass shower"
    },
    {
      src: "/images/gallery/15-walk-in-closet.jpg",
      alt: "Walk-in closet off the master suite",
      caption: "Walk-in closet off the master suite"
    },
    {
      src: "/images/gallery/16-bedroom-two.jpg",
      alt: "Second bedroom with built-in shelving",
      caption: "Second bedroom, with built-in shelving"
    },
    {
      src: "/images/gallery/17-bedroom-three.jpg",
      alt: "Third bedroom with a built-in wardrobe",
      caption: "Third bedroom, with a built-in wardrobe"
    },
    {
      src: "/images/gallery/18-office.jpg",
      alt: "Home office with a built-in desk and shelving",
      caption: "The office — equally usable as a fifth bedroom"
    },
    {
      src: "/images/gallery/19-powder-room.jpg",
      alt: "Half bathroom with vanity and toilet",
      caption: "Half bathroom"
    },
    {
      src: "/images/gallery/20-laundry.jpg",
      alt: "Separate laundry and utility room with a sink",
      caption: "Separate laundry and utility room"
    },
    {
      src: "/images/gallery/21-back-porch.jpg",
      alt: "Covered back porch enclosed with wrought iron gates",
      caption: "Covered back porch, enclosed with wrought iron gates"
    },
    {
      src: "/images/gallery/22-porch-garden-view.jpg",
      alt: "View from the back porch out into the garden",
      caption: "Looking out from the back porch"
    },
    {
      src: "/images/gallery/23-backyard.jpg",
      alt: "Backyard with lawn and perimeter wall",
      caption: "Backyard — room for an outdoor toilet and a storage room"
    },
    {
      src: "/images/gallery/24-lime-tree.jpg",
      alt: "Lime tree growing in the backyard",
      caption: "One of the fruit trees: julie and starch mango, cherry, portugal, plum, coconut and limes"
    },
    {
      src: "/images/gallery/25-floor-plan.jpg",
      alt: "Floor plan of the house",
      caption: "Floor plan — 4 bedrooms, office, 2.5 bathrooms and an enclosed garage"
    },
  ];

  /**
   * All twenty photographs used to be fetched at full size the moment the
   * component mounted, in parallel, before the visitor had scrolled anywhere
   * near the gallery. On a phone on mobile data — which is how most people
   * in Trinidad will open this link, often from WhatsApp — that is several
   * megabytes spent before the hero has finished painting, and it competes
   * with the one image that actually matters.
   *
   * The browser handles this better than we can: the selected image is in the
   * markup so it loads immediately, and the thumbnails below carry
   * loading="lazy" so they arrive as the gallery comes into view. What is
   * kept is the neighbour prefetch — the next and previous frames only —
   * because that is what makes arrow-key paging feel instant without
   * downloading the whole set.
   */
  useEffect(() => {
    const neighbours = [
      (selectedImageIndex + 1) % images.length,
      (selectedImageIndex - 1 + images.length) % images.length,
    ];
    neighbours.forEach((i) => {
      const img = new Image();
      img.src = images[i].src;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedImageIndex]);

  const handleImageError = (index: number) => {
    console.error(`Failed to load image: ${images[index].src}`);
    setImageErrors(prev => new Set(prev).add(index));
  };

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const goToNextImage = () => {
    setSelectedImageIndex(prevIndex => (prevIndex + 1) % images.length);
  };

  const goToPreviousImage = () => {
    setSelectedImageIndex(prevIndex => (prevIndex - 1 + images.length) % images.length);
  };

  // Handle keyboard shortcuts for lightbox navigation
  useEffect(() => {
    if (!isLightboxOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        goToNextImage();
      } else if (event.key === 'ArrowLeft') {
        goToPreviousImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Prevent background scrolling while lightbox is open
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Property Gallery</h2>
        </div>

        {/* Main Image with Caption */}
        <div className="mb-8">
          {/* 4:3 on a dark ground rather than 16:9 on light grey. Most of the
              room photographs are portrait, and a portrait image letterboxed
              inside a wide pale box reads as a loading failure. Against dark
              the bars look like a lightbox surround, which is what they are,
              and the photographs carry better. object-contain stays: cropping
              a room to fill the frame throws away the part a buyer is trying
              to see. */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg bg-gray-900">
            <button
              type="button"
              onClick={() => openLightbox(selectedImageIndex)}
              className="group w-full h-full cursor-zoom-in"
              aria-label="Open image in fullscreen"
            >
              <img
                src={images[selectedImageIndex].src}
                alt={images[selectedImageIndex].alt}
                className="w-full h-full object-contain"
                onError={() => handleImageError(selectedImageIndex)}
              />

              {/* Hover/Focus overlay cue */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 focus-visible:bg-black/20 transition-colors">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-flex items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-md p-3">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                  </span>
                </div>
              </div>

              {/* Persistent corner badge hint */}
              <div className="pointer-events-none absolute top-2 right-2 z-[1] inline-flex items-center gap-1 rounded-full bg-black/60 text-white px-2 py-1 text-[11px] sm:text-xs">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <span className="sm:hidden">Tap to expand</span>
                <span className="hidden sm:inline">Click to enlarge</span>
              </div>
            </button>
            {/* Caption overlay for md+ screens only */}
            <div className="hidden sm:block absolute bottom-0 left-0 right-0 bg-black/75 text-white p-4">
              <p className="text-base md:text-lg font-medium">{images[selectedImageIndex].caption}</p>
            </div>
          </div>
          {/* Mobile caption below image (no overlay) */}
          <div className="sm:hidden mt-2">
            <p className="text-xs text-gray-700 text-center">{images[selectedImageIndex].caption}</p>
          </div>
        </div>

        {/* Thumbnail Gallery - Simplified Layout */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className={`relative w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden shadow-md transition-all duration-200 group ${
                selectedImageIndex === index 
                  ? 'ring-4 ring-green-500 scale-105' 
                  : 'hover:scale-105'
              }`}
            >
              {imageErrors.has(index) ? (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-xs">Error</span>
                </div>
              ) : (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-contain"
                  loading="lazy"
                  decoding="async"
                  onError={() => handleImageError(index)}
                />
              )}
              {/* Hover caption for thumbnails - only visible on hover */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-75 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <p className="text-white text-xs text-center px-1">
                  {image.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Image Counter */}
        <div className="text-center">
          <span className="text-sm text-gray-500">
            {selectedImageIndex + 1} of {images.length} photos
          </span>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black bg-opacity-90 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Header with close button */}
          <div className="flex items-center px-4 py-3 flex-shrink-0">
            <div className="flex-1">
              <span className="text-white text-sm">
                {selectedImageIndex + 1} / {images.length}
              </span>
            </div>
            <div className="text-white text-center flex-1">
              <span className="text-lg font-bold text-green-400">$1.95M</span>
              <span className="text-sm text-gray-300 ml-2">(Priced below value!)</span>
            </div>
            <div className="flex-1 flex justify-end">
              <button
                type="button"
                className="text-white hover:text-gray-200 focus:outline-none"
                onClick={closeLightbox}
                aria-label="Close image viewer"
              >
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          {/* Image container with proper constraints */}
          <div className="relative flex-1 flex items-center justify-center px-4 py-2 min-h-0">
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={images[selectedImageIndex].src}
                alt={images[selectedImageIndex].alt}
                className="max-w-full max-h-full w-auto h-auto object-contain select-none"
                style={{
                  maxWidth: 'calc(100vw - 2rem)',
                  maxHeight: 'calc(100vh - 8rem)'
                }}
                draggable={false}
                onError={() => handleImageError(selectedImageIndex)}
              />

              {/* Previous Button */}
              <button
                type="button"
                onClick={goToPreviousImage}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 focus:outline-none transition-colors"
                aria-label="Previous image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={goToNextImage}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 focus:outline-none transition-colors"
                aria-label="Next image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Caption */}
          <div className="px-4 pb-4 flex-shrink-0">
            <p className="text-white text-center text-sm sm:text-base">
              {images[selectedImageIndex].caption}
            </p>
          </div>

          {/* Callout in bottom left */}
          <div className="absolute bottom-20 left-4 z-10">
            <div className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-lg transition-colors duration-200">
              <a 
                href="tel:+1-868-727-7371"
                className="flex items-center gap-2 font-semibold text-sm sm:text-base"
                aria-label="Call (868) 727-7371 now"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call 727-7371 now!
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ImageGallery; 

