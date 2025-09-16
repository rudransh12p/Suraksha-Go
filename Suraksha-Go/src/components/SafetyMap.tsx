import React, { useState } from 'react';
import { Screen } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { 
  ArrowLeft, 
  Search, 
  MapPin, 
  Shield, 
  Building2, 
  Hospital, 
  Phone,
  Navigation
} from 'lucide-react';

interface SafetyMapProps {
  onNavigate: (screen: Screen) => void;
}

interface POI {
  id: string;
  type: 'police' | 'hospital' | 'embassy';
  name: string;
  distance: string;
  x: number;
  y: number;
}

export function SafetyMap({ onNavigate }: SafetyMapProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  // Mock points of interest
  const pois: POI[] = [
    { id: '1', type: 'police', name: 'Central Police Station', distance: '0.3 km', x: 25, y: 30 },
    { id: '2', type: 'hospital', name: 'Barcelona General Hospital', distance: '0.8 km', x: 70, y: 45 },
    { id: '3', type: 'embassy', name: 'US Embassy', distance: '1.2 km', x: 45, y: 20 },
    { id: '4', type: 'police', name: 'Tourist Police', distance: '0.5 km', x: 60, y: 70 },
  ];

  const getIconForPOI = (type: string) => {
    switch (type) {
      case 'police': return <Shield className="h-4 w-4" />;
      case 'hospital': return <Hospital className="h-4 w-4" />;
      case 'embassy': return <Building2 className="h-4 w-4" />;
      default: return <MapPin className="h-4 w-4" />;
    }
  };

  const getColorForPOI = (type: string) => {
    switch (type) {
      case 'police': return 'text-blue-600';
      case 'hospital': return 'text-red-600';
      case 'embassy': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-card border-b">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate('home')}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h2 className="flex-1 m-0">My Safety Map</h2>
        <Button variant="ghost" size="sm">
          <Navigation className="h-4 w-4" />
        </Button>
      </div>

      {/* Search Bar */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search location for safety info..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Map View */}
      <div className="relative mx-4 mb-4">
        <Card className="p-0 overflow-hidden">
          {/* Mock Map Container */}
          <div className="relative h-96 bg-gradient-to-br from-green-100 to-blue-100">
            
            {/* Safety Zone Overlays */}
            {/* Safe Zone (Green) */}
            <div className="absolute inset-x-4 top-4 bottom-20 bg-green-200/30 rounded-lg border-2 border-green-300/50" />
            
            {/* Caution Zone (Yellow) */}
            <div className="absolute right-4 bottom-4 w-24 h-24 bg-yellow-200/40 rounded-lg border-2 border-yellow-300/50" />
            
            {/* Your Location */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg">
                <div className="w-8 h-8 bg-blue-600/20 rounded-full absolute -inset-2 animate-pulse" />
              </div>
            </div>

            {/* Points of Interest */}
            {pois.map((poi) => (
              <div
                key={poi.id}
                className={`absolute w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer transition-transform hover:scale-110 ${
                  poi.type === 'police' ? 'bg-blue-600' :
                  poi.type === 'hospital' ? 'bg-red-600' :
                  'bg-green-600'
                }`}
                style={{ 
                  left: `${poi.x}%`, 
                  top: `${poi.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onClick={() => setSelectedZone(poi.id)}
              >
                <div className="flex items-center justify-center w-full h-full text-white">
                  {getIconForPOI(poi.type)}
                </div>
              </div>
            ))}

            {/* Zone Legend */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
              <h4 className="m-0 text-sm">Safety Zones</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded" />
                  <span>Safe Area</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded" />
                  <span>Caution Zone</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded" />
                  <span>High Risk</span>
                </div>
              </div>
            </div>

            {/* Current Location Badge */}
            <div className="absolute bottom-4 left-4">
              <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                <MapPin className="h-3 w-3 mr-1" />
                You are here
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Points of Interest List */}
      <div className="px-4 pb-4 space-y-3">
        <h3 className="m-0">Nearby Points of Interest</h3>
        
        {pois.map((poi) => (
          <Card key={poi.id} className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-muted ${getColorForPOI(poi.type)}`}>
                  {getIconForPOI(poi.type)}
                </div>
                <div>
                  <h4 className="m-0 text-sm">{poi.name}</h4>
                  <p className="text-xs text-muted-foreground m-0">{poi.distance} away</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Navigation className="h-3 w-3 mr-1" />
                  Navigate
                </Button>
                <Button variant="outline" size="sm">
                  <Phone className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}