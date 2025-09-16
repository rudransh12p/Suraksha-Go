import React from 'react';
import { Screen } from '../App';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Phone, 
  Shield, 
  Hospital, 
  Building2, 
  MapPin,
  MessageCircle,
  AlertTriangle
} from 'lucide-react';

interface EmergencyContactsProps {
  onNavigate: (screen: Screen) => void;
}

interface Contact {
  id: string;
  name: string;
  number: string;
  type: 'emergency' | 'police' | 'medical' | 'embassy' | 'personal';
  description: string;
  available24h: boolean;
  icon: React.ReactNode;
  color: string;
}

export function EmergencyContacts({ onNavigate }: EmergencyContactsProps) {
  const contacts: Contact[] = [
    {
      id: '1',
      name: 'Emergency Services',
      number: '112',
      type: 'emergency',
      description: 'General emergency number for Spain',
      available24h: true,
      icon: <AlertTriangle className="h-5 w-5" />,
      color: 'bg-red-500'
    },
    {
      id: '2',
      name: 'Local Police',
      number: '+34 932 900 200',
      type: 'police',
      description: 'Barcelona Police Department',
      available24h: true,
      icon: <Shield className="h-5 w-5" />,
      color: 'bg-blue-500'
    },
    {
      id: '3',
      name: 'Tourist Police',
      number: '+34 933 424 500',
      type: 'police',
      description: 'Specialized tourist assistance',
      available24h: true,
      icon: <Shield className="h-5 w-5" />,
      color: 'bg-blue-600'
    },
    {
      id: '4',
      name: 'Medical Emergency',
      number: '+34 932 275 222',
      type: 'medical',
      description: 'Hospital Clinic Barcelona',
      available24h: true,
      icon: <Hospital className="h-5 w-5" />,
      color: 'bg-red-600'
    },
    {
      id: '5',
      name: 'US Embassy',
      number: '+34 932 802 227',
      type: 'embassy',
      description: 'U.S. Consulate General Barcelona',
      available24h: false,
      icon: <Building2 className="h-5 w-5" />,
      color: 'bg-green-600'
    },
    {
      id: '6',
      name: 'Emergency Contact',
      number: '+1 555 123 4567',
      type: 'personal',
      description: 'Sarah Doe (Sister)',
      available24h: true,
      icon: <Phone className="h-5 w-5" />,
      color: 'bg-purple-600'
    }
  ];

  const handleCall = (contact: Contact) => {
    // In a real app, this would initiate a phone call
    alert(`Calling ${contact.name} at ${contact.number}`);
  };

  const handleMessage = (contact: Contact) => {
    // In a real app, this would open SMS or messaging app
    alert(`Opening message to ${contact.name}`);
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
        <h2 className="flex-1 m-0">Emergency Contacts</h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Emergency Notice */}
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <h4 className="m-0 text-red-900">In Case of Emergency</h4>
              <p className="text-sm text-red-700 m-0 mt-1">
                For immediate emergencies, call 112 (Spain's emergency number). 
                This connects you to police, fire, and medical services.
              </p>
            </div>
          </div>
        </Card>

        {/* Quick Access Emergency */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => handleCall(contacts[0])}
            className="h-20 bg-red-600 hover:bg-red-700 text-white"
            size="lg"
          >
            <div className="flex flex-col items-center gap-1">
              <AlertTriangle className="h-6 w-6" />
              <span>Emergency</span>
              <span className="text-sm opacity-90">112</span>
            </div>
          </Button>
          
          <Button
            onClick={() => handleCall(contacts[1])}
            className="h-20 bg-blue-600 hover:bg-blue-700 text-white"
            size="lg"
          >
            <div className="flex flex-col items-center gap-1">
              <Shield className="h-6 w-6" />
              <span>Police</span>
              <span className="text-sm opacity-90">Local</span>
            </div>
          </Button>
        </div>

        {/* All Contacts */}
        <div className="space-y-3">
          <h3 className="m-0">All Emergency Contacts</h3>
          
          {contacts.map((contact) => (
            <Card key={contact.id} className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg text-white ${contact.color}`}>
                  {contact.icon}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="m-0 truncate">{contact.name}</h4>
                    {contact.available24h && (
                      <Badge variant="secondary" className="text-xs">
                        24/7
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground m-0 mb-1">
                    {contact.description}
                  </p>
                  <p className="text-sm font-mono m-0">{contact.number}</p>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCall(contact)}
                  >
                    <Phone className="h-4 w-4" />
                  </Button>
                  
                  {contact.type !== 'emergency' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleMessage(contact)}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Location Services Note */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="m-0 text-blue-900">Location Sharing</h4>
              <p className="text-sm text-blue-700 m-0 mt-1">
                Your location will be automatically shared with emergency services 
                when you call from this app for faster response times.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}