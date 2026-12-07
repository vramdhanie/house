import React from 'react';
import { VALUATION_TEXT, PRICE_PER_SQ_FT, BELOW_VALUATION_PCT } from '../lib/listing';

const PropertyDetails: React.FC = () => {
  /**
   * All confirmed by the owners.
   *
   * The mortgage entry is worded as a discharge rather than as "no
   * encumbrances", because there is a mortgage on the property and it is
   * cleared out of the sale proceeds at closing. That is the ordinary way a
   * mortgaged house changes hands in Trinidad and a buyer's attorney handles
   * it as routine — but it is not the same statement as "unencumbered", and
   * a buyer who found a charge on the deed after reading that word here
   * would be right to walk. Saying plainly how it will be handled is both
   * accurate and more reassuring than silence, since the alternative is the
   * buyer discovering it themselves during the title search.
   */
  const titleFacts = [
    {
      label: 'Freehold land',
      detail: 'Owned outright under deed — not leasehold, not state land.',
    },
    {
      label: 'Land & building taxes',
      detail: 'Paid up to date. Receipts available.',
    },
    {
      label: 'WASA',
      detail: 'Account clear. Clearance certificate obtained on signing, as it is valid for three months.',
    },
    {
      label: 'Approved plans',
      detail: 'Approved building plans and Completion Certificate from Town & Country Planning.',
    },
    {
      label: 'Mortgage',
      detail: 'Discharged from the sale proceeds at closing. No other encumbrances on the deed.',
    },
    {
      label: 'Professional valuation',
      detail: `Valued at ${VALUATION_TEXT}. Report available to serious buyers on request.`,
    },
    {
      label: 'No agent commission',
      detail: 'Sold directly by the owners, so neither side pays a percentage.',
    },
  ];

  const features = [
    { icon: "🏠", label: "Square Footage", value: "3,100 sq ft" },
    { icon: "🛏️", label: "Bedrooms", value: "4 + Office" },
    { icon: "🚿", label: "Bathrooms", value: "2.5" },
    { icon: "🚗", label: "Garage", value: "2-car enclosed" },
    { icon: "🌳", label: "Lot Size", value: "10,000 sq ft (50' x 200')" },
    { icon: "❄️", label: "Cooling", value: "Fully air conditioned" },
  ];

  const landFeatures = [
    "Freehold land ownership",
    "Plot size: 50' x 200' (10,000 sq ft)",
    "Located in Kelly Village, Caroni",
    "About 7 minutes from the airport",
    "15 minutes from Trincity Mall",
    "20 minutes from PriceSmart"
  ];

  const yardFeatures = [
    "Front yard: 50' x 30' with parking and driveway",
    "Remote controlled gate for driveway access",
    "Pedestrian gate with path to main entry",
    "Side gates and high fence secure the backyard",
    "Fruit trees: julie mango, starch mango, cherry, portugal, plum, coconut, limes",
    "Tank stand/storage room with 1,400 gallons water capacity",
    "Water pump and garden supplies storage",
    "Plumbing for additional toilet"
  ];

  const houseFeatures = [
      "Large open floor plan including kitchen, dining, and living room",
      "Additional room usable as office or 5th bedroom",
    "Fully air conditioned with regular service",
    "New kitchen cabinets with quartz countertops",
    "2.5 bathrooms including master bath with shower, tub, and dual sinks",
    "150L solar water heater",
    "7-foot kitchen island with prep sink",
    "Enclosed 2-car garage with remote controlled roll-up door",
    "Covered back porch enclosed with wrought iron gates",
    "Dishwasher included",
    "Storage shelves in garage",
    "Separate laundry/utility room",
    "4 bedrooms, including a master suite, with ample closet space in each",
    "Extra walk-in closet near garage for bulk storage",
    "Continuously serviced by Rentokil since construction"
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Property Overview */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Property Overview</h2>
            
            
            {/* Key Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">{feature.icon}</div>
                  <div className="text-sm text-gray-500">{feature.label}</div>
                  <div className="font-semibold text-gray-900">{feature.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Land & Location */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Land & Location</h3>
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <ul className="space-y-3">
                {landFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Yard Features */}
        <div className="mt-12 bg-white p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Yard & Outdoor Features</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Front Yard</h4>
              <ul className="space-y-2">
                {yardFeatures.slice(0, 3).map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Backyard & Storage</h4>
              <ul className="space-y-2">
                {yardFeatures.slice(3).map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* House Features */}
        <div className="mt-8 bg-white p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">House Features & Amenities</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {houseFeatures.map((feature, index) => (
              <div key={index} className="flex items-start">
                <svg className="w-4 h-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Title & Documents.

            The section most Trinidad listings leave out and the one a serious
            buyer's attorney goes looking for first. Freehold tenure, a clean
            deed and current taxes are what turn "interested" into an offer,
            and saying so up front removes a round of questions before anyone
            has driven out to Caroni.

            Only claims we can stand behind appear here. See CONFIRM_WITH_OWNER
            below for the ones still to be verified — do not move them up into
            the rendered list until someone has actually checked. */}
        <div className="mt-8 bg-white p-8 rounded-lg shadow-sm border-l-4 border-green-600">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Title &amp; Documents</h3>
          <p className="text-gray-600 mb-6 text-sm">
            Sold privately by the owners &mdash; no agent commission on either side.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {titleFacts.map((fact, index) => (
              <div key={index} className="flex items-start">
                <svg className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{fact.label}</div>
                  <div className="text-gray-600 text-sm">{fact.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investment note. Piarco is seven minutes away, which is the single
            fact that makes this interesting to a landlord rather than only to
            a family. No yield figures: we have no rental comparables for this
            street, and an invented number is worse than none. */}
        <div className="mt-8 bg-gray-900 text-white p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold mb-4">For Investors</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="text-green-400 font-semibold mb-1">Seven minutes from Piarco</div>
              <p className="text-gray-300">
                Close enough for airline crew, corporate tenants and short-stay guests,
                on a quiet residential street rather than a main road.
              </p>
            </div>
            <div>
              <div className="text-green-400 font-semibold mb-1">{PRICE_PER_SQ_FT} per square foot</div>
              <p className="text-gray-300">
                3,100 sq ft of house on 10,000 sq ft of freehold land, asking
                {' '}{BELOW_VALUATION_PCT}% below a professional valuation.
              </p>
            </div>
            <div>
              <div className="text-green-400 font-semibold mb-1">Room to extend</div>
              <p className="text-gray-300">
                A 50&#39; &times; 200&#39; lot with the house well forward of the rear boundary,
                plus existing plumbing for an additional toilet in the backyard.
              </p>
            </div>
          </div>
        </div>

        {/* Location & Description */}
        <div className="mt-8 bg-white p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Location & Neighborhood</h3>
          <p className="text-gray-600 mb-4">
          This street in Kelly Village is very quiet and family-oriented with an active neighbourhood watch. The neighbours are  friendly and look out for each other. Our children enjoyed riding their bikes and scooters on the road on evenings, or playing cricket, football, volleyball or badminton in the backyard. We have spent 14 very happy years here making unforgettable memories.
          </p>
          <p className="text-gray-600">
          This home is conveniently located as it is just off the Caroni South Bank Road and minutes from the airport and Churchill Roosevelt Highway. Trincity Mall, Pricesmart and Valpark Shopping Plaza are all 15-20 minutes away.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PropertyDetails; 