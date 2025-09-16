import React, { useState } from 'react';
import { Screen } from '../App';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  Shield, 
  AlertTriangle, 
  Phone, 
  FileText, 
  Map, 
  CreditCard,
  ShieldAlert,
  LogOut,
  Settings
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface User {
  id: string;
  email: string;
  user_metadata?: {
    name?: string;
  };
}

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  user: User;
  onSignOut: () => void;
}

export function HomeScreen({ onNavigate, user, onSignOut }: HomeScreenProps) {
  const [sosPressed, setSosPressed] = useState(false);
  const [safetyStatus] = useState<'safe' | 'caution' | 'danger'>('safe');

  const handleSOSPress = () => {
    setSosPressed(true);
    // Reset after animation
    setTimeout(() => setSosPressed(false), 200);
    // In a real app, this would trigger emergency protocols
    alert('SOS activated! Emergency services have been notified.');
  };

  const getSafetyStatusColor = () => {
    switch (safetyStatus) {
      case 'safe': return 'bg-green-500';
      case 'caution': return 'bg-yellow-500';
      case 'danger': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getSafetyStatusText = () => {
    switch (safetyStatus) {
      case 'safe': return 'Safe Area';
      case 'caution': return 'Caution - Low Risk';
      case 'danger': return 'High Risk Area';
      default: return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 bg-card border-b">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="" alt="Profile" />
            <AvatarFallback>
              {user.user_metadata?.name ? 
                user.user_metadata.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) :
                user.email.slice(0, 2).toUpperCase()
              }
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="m-0">{user.user_metadata?.name || user.email}</h3>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Barcelona, Spain</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={onSignOut}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Safety Status Banner */}
      <div className="p-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded-full ${getSafetyStatusColor()}`} />
            <div>
              <h4 className="m-0">Safety Status</h4>
              <p className="text-sm text-muted-foreground m-0">{getSafetyStatusText()}</p>
            </div>
            <Badge variant={safetyStatus === 'safe' ? 'secondary' : safetyStatus === 'caution' ? 'outline' : 'destructive'} className="ml-auto">
              {safetyStatus.toUpperCase()}
            </Badge>
          </div>
        </Card>
      </div>

      {/* SOS Button */}
      <div className="px-4 pb-6">
        <Button
          onClick={handleSOSPress}
          className={`w-full h-20 bg-red-600 hover:bg-red-700 text-white transition-all duration-200 ${
            sosPressed ? 'scale-95' : 'scale-100'
          }`}
          size="lg"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-8 w-8" />
            <div>
              <div className="text-xl">SOS EMERGENCY</div>
              <div className="text-sm opacity-90">Long press for emergency</div>
            </div>
          </div>
        </Button>
      </div>

      {/* Main Navigation */}
      <div className="p-4 space-y-4">
        <h3 className="m-0">Quick Access</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <Card 
            className="p-4 cursor-pointer hover:bg-accent transition-colors"
            onClick={() => onNavigate('digitalId')}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <CreditCard className="h-8 w-8 text-primary" />
              <div>
                <h4 className="m-0">My Digital ID</h4>
                <p className="text-sm text-muted-foreground m-0">Quick access QR</p>
              </div>
            </div>
          </Card>

          <Card 
            className="p-4 cursor-pointer hover:bg-accent transition-colors"
            onClick={() => onNavigate('incident')}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <h4 className="m-0">Incident Report</h4>
                <p className="text-sm text-muted-foreground m-0">Report issues</p>
              </div>
            </div>
          </Card>

          <Card 
            className="p-4 cursor-pointer hover:bg-accent transition-colors"
            onClick={() => onNavigate('contacts')}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <Phone className="h-8 w-8 text-primary" />
              <div>
                <h4 className="m-0">Emergency Contacts</h4>
                <p className="text-sm text-muted-foreground m-0">Quick dial</p>
              </div>
            </div>
          </Card>

          <Card 
            className="p-4 cursor-pointer hover:bg-accent transition-colors"
            onClick={() => onNavigate('map')}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <Map className="h-8 w-8 text-primary" />
              <div>
                <h4 className="m-0">My Safety Map</h4>
                <p className="text-sm text-muted-foreground m-0">View safe zones</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* My Digital ID Preview */}
      <div className="p-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="m-0">Digital ID Ready</h4>
              <p className="text-sm text-muted-foreground m-0">Available offline • Tap to view QR</p>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate('digitalId')}
            >
              <Shield className="h-4 w-4 mr-2" />
              View
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}