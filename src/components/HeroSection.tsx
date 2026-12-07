import {
  HERO_IMAGE,
  PRICE_TEXT,
  VALUATION_TEXT,
  PRICE_PER_SQ_FT,
  BELOW_VALUATION_PCT,
} from '../lib/listing';

/**
 * The hero.
 *
 * The image was previously pulled from a Cloudinary account that now answers
 * 401, so the first thing every visitor saw was a black rectangle where the
 * house should be. The same photograph already ships in public/images and is
 * served from this domain, so it is loaded from there: one less third party
 * that can quietly take the listing's best asset offline.
 *
 * `fetchPriority="high"` rather than a JavaScript preloader. The old version
 * ran a `new Image()` in an effect to warm the cache, which cannot help — the
 * <img> below is in the initial markup and the browser's preload scanner
 * finds it first. All the effect did was fire a second request and log an
 * error when it failed.
 */
const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gray-900">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src={HERO_IMAGE}
          alt="The front of the house, showing the driveway, garage and front yard"
          fetchPriority="high"
        />
        {/* A gradient rather than a flat wash: the headline sits high and the
            price cards low, so the middle of the photograph can stay bright.
            Written as bg-black/60, not bg-opacity-60 — Tailwind 4 dropped the
            bg-opacity-* utilities, so the old class was doing nothing at all
            and the overlay never appeared. */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow">
            Spacious Family Home in Caroni
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 drop-shadow">
            Kelly Village &middot; 4 bedrooms &middot; 10,000 sq ft of freehold land
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center sm:items-stretch gap-4 sm:gap-6">
            <div className="bg-white/95 rounded-lg px-6 py-4 text-center shadow-lg">
              <div className="text-3xl font-bold text-green-700">{PRICE_TEXT}</div>
              <div className="text-sm text-gray-600">Asking price</div>
              <div className="mt-2 pt-2 border-t border-gray-200 text-xs text-gray-600">
                Valued at {VALUATION_TEXT}
                <span className="block font-semibold text-green-700">
                  {BELOW_VALUATION_PCT}% below valuation
                </span>
              </div>
            </div>

            <div className="bg-white/95 rounded-lg px-6 py-4 text-center shadow-lg flex flex-col justify-center">
              <div className="text-2xl font-bold text-gray-900">3,100 sq ft</div>
              <div className="text-sm text-gray-600">Living space</div>
              <div className="mt-1 text-xs text-gray-500">{PRICE_PER_SQ_FT} per sq ft</div>
            </div>

            <div className="bg-white/95 rounded-lg px-6 py-4 text-center shadow-lg flex flex-col justify-center">
              <div className="text-2xl font-bold text-gray-900">4 + office</div>
              <div className="text-sm text-gray-600">Bedrooms</div>
              <div className="mt-1 text-xs text-gray-500">2.5 bathrooms</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
