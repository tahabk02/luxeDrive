import { MapPin, Phone, Clock } from "lucide-react";
import { useState } from "react";

interface Location {
  name: string;
  lat: number;
  lng: number;
  description: string;
}

interface LocationMapProps {
  locations?: Location[];
}

export const LocationMap: React.FC<LocationMapProps> = ({
  locations = [
    {
      name: "Casablanca Headquarters",
      lat: 33.5731,
      lng: -7.5898,
      description: "Main office and car rental service",
    },
    {
      name: "Rabat Branch",
      lat: 34.0209,
      lng: -6.8416,
      description: "Capital city operations center",
    },
    {
      name: "Fès Hub",
      lat: 34.0331,
      lng: -5.0033,
      description: "Northern Morocco rental service",
    },
    {
      name: "Marrakech Office",
      lat: 31.6295,
      lng: -8.0075,
      description: "Atlas region operations",
    },
    {
      name: "Tangier Location",
      lat: 35.7595,
      lng: -5.833,
      description: "Northern gateway rental center",
    },
  ],
}) => {
  const [selectedLocation, setSelectedLocation] = useState<Location>(
    locations[0],
  );

  // Generate Google Maps embed URL
  const mapsUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2656088.1838696743!2d${selectedLocation.lng}!3d${selectedLocation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2sfr!4v1234567890123`;

  return (
    <div className="space-y-8">
      {/* Main Map */}
      <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-border h-[500px]">
        <iframe
          src={mapsUrl}
          style={{ border: 0, width: "100%", height: "100%" }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Location List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {locations.map((location, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedLocation(location)}
            className={`p-4 rounded-xl text-left transition-all ${
              selectedLocation.name === location.name
                ? "bg-amber-500 text-white shadow-lg"
                : "bg-white border border-border text-foreground hover:border-amber-500 hover:shadow-lg"
            }`}
          >
            <div className="flex items-start gap-2 mb-2">
              <MapPin
                className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                  selectedLocation.name === location.name
                    ? "text-white"
                    : "text-amber-500"
                }`}
              />
              <h3 className="font-bold text-sm">{location.name}</h3>
            </div>
            <p
              className={`text-xs ${
                selectedLocation.name === location.name
                  ? "text-white/90"
                  : "text-muted-foreground"
              }`}
            >
              {location.description}
            </p>
          </button>
        ))}
      </div>

      {/* Selected Location Details */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <h3 className="font-bold text-foreground">
                {selectedLocation.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {selectedLocation.description}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Phone</p>
              <h3 className="font-bold text-foreground">+212 5 22 12 34 56</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Available 24/7
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Hours</p>
              <h3 className="font-bold text-foreground">24/7 Open</h3>
              <p className="text-sm text-muted-foreground mt-1">
                All week long
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
