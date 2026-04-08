import React from 'react';
import { MapPin, Phone, Clock, ExternalLink, Navigation } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { restaurantInfo } from '../data/menu';

interface ContactProps {
  onCall: () => void;
  onGetDirections: () => void;
}

export const Contact = ({ onCall, onGetDirections }: ContactProps) => {
  return (
    <div className="flex flex-col gap-6 pb-32 px-6 pt-6">
      <h1 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">VISIT US</h1>
      
      {/* Map Card */}
      <Card className="p-0 h-64 relative">
        <iframe
          src={restaurantInfo.googleMapsEmbed}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Restaurant Location"
        />
        <div className="absolute bottom-4 right-4">
          <Button size="sm" className="shadow-lg gap-2" onClick={onGetDirections}>
            <Navigation size={16} />
            Open in Maps
          </Button>
        </div>
      </Card>

      {/* Info Cards */}
      <div className="grid gap-4">
        <Card className="p-5 flex gap-4 items-start">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <MapPin className="text-red-600" size={20} />
          </div>
          <div>
            <h4 className="font-black text-gray-900 text-sm mb-1 uppercase tracking-wider">Address</h4>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {restaurantInfo.address}
            </p>
          </div>
        </Card>

        <Card className="p-5 flex gap-4 items-start" onClick={onCall}>
          <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Phone className="text-orange-600" size={20} />
          </div>
          <div>
            <h4 className="font-black text-gray-900 text-sm mb-1 uppercase tracking-wider">Phone</h4>
            <p className="text-sm text-gray-600 font-medium">
              {restaurantInfo.phone}
            </p>
            <p className="text-[10px] text-orange-600 font-bold uppercase mt-1">Tap to call now</p>
          </div>
        </Card>

        <Card className="p-5 flex gap-4 items-start">
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock className="text-amber-600" size={20} />
          </div>
          <div>
            <h4 className="font-black text-gray-900 text-sm mb-1 uppercase tracking-wider">Hours</h4>
            <p className="text-sm text-gray-600 font-medium">
              Open Daily: 11:00 AM - 11:00 PM
            </p>
          </div>
        </Card>
      </div>

      <div className="mt-4 text-center">
        <h3 className="text-lg font-black text-gray-900 mb-2">Visit Us Today!</h3>
        <p className="text-sm text-gray-500 font-medium mb-6">
          Experience the best Indian & Chinese flavors in Uttam Nagar.
        </p>
        <Button variant="accent" size="lg" className="w-full gap-2" onClick={() => window.open(restaurantInfo.zomatoLink, '_blank')}>
          <ExternalLink size={20} />
          Order Online via Zomato
        </Button>
      </div>
    </div>
  );
};
