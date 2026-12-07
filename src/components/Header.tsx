import { PRICE_TEXT, VALUATION_TEXT, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF, EMAIL, EMAIL_HREF } from '../lib/listing';

const Header: React.FC = () => {
  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Spacious Family Home</h1>
              <span className="ml-3 sm:ml-4 text-xs sm:text-sm text-gray-500">Kelly Village, Caroni</span>
            </div>
            <div className="hidden sm:flex items-center space-x-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">{PRICE_TEXT}</div>
                <div className="text-sm text-gray-500">Asking price</div>
                <div className="text-sm text-gray-400">Valued at {VALUATION_TEXT}</div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="bg-green-50 border-b border-green-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-6">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center text-sm sm:text-base text-green-700 hover:text-green-800 font-medium"
              aria-label={`Call or text ${PHONE_DISPLAY}`}
            >
              <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              {PHONE_DISPLAY}
            </a>
            <span className="hidden sm:inline text-green-300">|</span>
            {/* WhatsApp first-class rather than expecting someone to copy the
                number out: in Trinidad this is how a listing actually gets
                passed around and how most enquiries will arrive. */}
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm sm:text-base text-green-700 hover:text-green-800 font-medium"
              aria-label="Message us on WhatsApp"
            >
              <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.896 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.886-9.885 9.886m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
            <span className="hidden sm:inline text-green-300">|</span>
            <a
              href={EMAIL_HREF}
              className="inline-flex items-center text-sm sm:text-base text-green-700 hover:text-green-800 font-medium break-all"
              aria-label={`Email ${EMAIL}`}
            >
              <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              {EMAIL}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header; 