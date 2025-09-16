import React, { useState } from 'react';
import { Screen } from '../App';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  QrCode, 
  Shield, 
  Download, 
  Share2,
  Check,
  Globe,
  Calendar,
  MapPin
} from 'lucide-react';

interface User {
  id: string;
  email: string;
  user_metadata?: {
    name?: string;
  };
}

interface DigitalIDProps {
  onNavigate: (screen: Screen) => void;
  user: User;
}

export function DigitalID({ onNavigate, user }: DigitalIDProps) {
  const [showQR, setShowQR] = useState(true);

  // User data from authenticated user
  const userData = {
    name: user.user_metadata?.name || user.email,
    nationality: 'United States', // This would come from user profile
    passportNumber: 'P123456789', // This would come from user profile
    issueDate: '2022-03-15',
    expiryDate: '2032-03-14',
    emergencyContact: '+1-555-123-4567', // This would come from user profile
    medicalInfo: 'No known allergies', // This would come from user profile
    currentLocation: 'Barcelona, Spain',
    email: user.email,
    userId: user.id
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
        <h2 className="flex-1 m-0">My Digital ID</h2>
        <Button variant="ghost" size="sm">
          <Share2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-4 space-y-6">
        {/* Status Banner */}
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Shield className="h-5 w-5 text-green-700" />
            </div>
            <div className="flex-1">
              <h4 className="m-0 text-green-900">Digital ID Active</h4>
              <p className="text-sm text-green-700 m-0">Blockchain-secured • Available offline</p>
            </div>
            <Badge className="bg-green-600">
              <Check className="h-3 w-3 mr-1" />
              Verified
            </Badge>
          </div>
        </Card>

        {/* QR Code Section */}
        <Card className="p-6">
          <div className="text-center space-y-4">
            <h3 className="m-0">Scannable ID</h3>
            
            {showQR ? (
              <div className="bg-white p-6 rounded-lg border-2 border-dashed border-gray-300 inline-block">
                {/* Mock QR Code */}
                <div className="w-48 h-48 bg-gray-900 relative">
                  <div className="absolute inset-2">
                    <div className="grid grid-cols-8 gap-1 h-full">
                      {Array.from({ length: 64 }, (_, i) => (
                        <div 
                          key={i} 
                          className={`${
                            Math.random() > 0.5 ? 'bg-white' : 'bg-gray-900'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Corner markers */}
                  <div className="absolute top-1 left-1 w-8 h-8 border-4 border-white" />
                  <div className="absolute top-1 right-1 w-8 h-8 border-4 border-white" />
                  <div className="absolute bottom-1 left-1 w-8 h-8 border-4 border-white" />
                  
                  {/* Center logo */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded flex items-center justify-center">
                    <Shield className="h-4 w-4 text-gray-900" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-48 h-48 mx-auto bg-muted rounded-lg flex items-center justify-center">
                <QrCode className="h-16 w-16 text-muted-foreground" />
              </div>
            )}
            
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground m-0">
                Scan to access secure tourist identification
              </p>
              <div className="flex gap-2 justify-center">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowQR(!showQR)}
                >
                  <QrCode className="h-4 w-4 mr-2" />
                  {showQR ? 'Hide QR' : 'Show QR'}
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Personal Information */}
        <Card className="p-4">
          <h3 className="mb-4">Personal Information</h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Full Name</label>
                <p className="m-0">{userData.name}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Nationality</label>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <p className="m-0">{userData.nationality}</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Passport Number</label>
                <p className="m-0 font-mono">{userData.passportNumber}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Current Location</label>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <p className="m-0">{userData.currentLocation}</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Issue Date</label>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <p className="m-0">{userData.issueDate}</p>
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Expiry Date</label>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <p className="m-0">{userData.expiryDate}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Emergency Information */}
        <Card className="p-4">
          <h3 className="mb-4">Emergency Information</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Emergency Contact</label>
              <p className="m-0 font-mono">{userData.emergencyContact}</p>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground">Medical Information</label>
              <p className="m-0">{userData.medicalInfo}</p>
            </div>
          </div>
        </Card>

        {/* Security Note */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="m-0 text-blue-900">Security & Privacy</h4>
              <p className="text-sm text-blue-700 m-0 mt-1">
                Your digital ID is encrypted and stored securely. Only essential information 
                is shared when scanned by authorized personnel.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}