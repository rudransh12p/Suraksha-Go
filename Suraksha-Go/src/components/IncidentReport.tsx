import React, { useState } from 'react';
import { Screen } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Camera, 
  MapPin, 
  AlertTriangle, 
  Shield, 
  Heart, 
  Package, 
  Users,
  Upload,
  Check
} from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface User {
  id: string;
  email: string;
  user_metadata?: {
    name?: string;
  };
}

interface Session {
  access_token: string;
  user: User;
}

interface IncidentReportProps {
  onNavigate: (screen: Screen) => void;
  user: User;
  session: Session;
}

type IncidentType = 'lost-item' | 'suspicious-activity' | 'medical-emergency' | 'theft' | 'harassment' | 'other';

interface IncidentTypeOption {
  id: IncidentType;
  label: string;
  icon: React.ReactNode;
  color: string;
}

export function IncidentReport({ onNavigate, user, session }: IncidentReportProps) {
  const [selectedType, setSelectedType] = useState<IncidentType | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hasMedia, setHasMedia] = useState(false);
  const [locationPinned, setLocationPinned] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const incidentTypes: IncidentTypeOption[] = [
    {
      id: 'lost-item',
      label: 'Lost Item',
      icon: <Package className="h-5 w-5" />,
      color: 'bg-orange-100 text-orange-700 border-orange-200'
    },
    {
      id: 'suspicious-activity',
      label: 'Suspicious Activity',
      icon: <AlertTriangle className="h-5 w-5" />,
      color: 'bg-yellow-100 text-yellow-700 border-yellow-200'
    },
    {
      id: 'medical-emergency',
      label: 'Medical Emergency',
      icon: <Heart className="h-5 w-5" />,
      color: 'bg-red-100 text-red-700 border-red-200'
    },
    {
      id: 'theft',
      label: 'Theft/Robbery',
      icon: <Shield className="h-5 w-5" />,
      color: 'bg-red-100 text-red-700 border-red-200'
    },
    {
      id: 'harassment',
      label: 'Harassment',
      icon: <Users className="h-5 w-5" />,
      color: 'bg-purple-100 text-purple-700 border-purple-200'
    },
    {
      id: 'other',
      label: 'Other',
      icon: <AlertTriangle className="h-5 w-5" />,
      color: 'bg-gray-100 text-gray-700 border-gray-200'
    }
  ];

  const handleSubmit = async () => {
    if (!selectedType || !title.trim() || !description.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Create incident report data
      const incidentData = {
        userId: user.id,
        userName: user.user_metadata?.name || user.email,
        type: selectedType,
        title: title.trim(),
        description: description.trim(),
        hasMedia,
        locationPinned,
        location: locationPinned ? 'Las Ramblas, Barcelona (Custom)' : 'Current Location',
        timestamp: new Date().toISOString(),
        status: 'submitted'
      };

      // Store incident report (you could extend this to send to authorities)
      const reportId = `IR-${Date.now()}`;
      
      // In a real implementation, you might want to:
      // 1. Store in database via your server
      // 2. Send to local authorities
      // 3. Trigger safety alerts if needed
      
      console.log('Incident report submitted:', { reportId, ...incidentData });
      
      setIsSubmitting(false);
      alert(`Incident report submitted successfully. Report ID: #${reportId}`);
      
      // Reset form
      setSelectedType(null);
      setTitle('');
      setDescription('');
      setHasMedia(false);
      setLocationPinned(false);
      onNavigate('home');
    } catch (error) {
      setIsSubmitting(false);
      console.error('Error submitting incident report:', error);
      alert('Failed to submit incident report. Please try again.');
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
        <h2 className="flex-1 m-0">Report Incident</h2>
      </div>

      <div className="p-4 space-y-6">
        {/* Report Type Selection */}
        <div>
          <h3 className="mb-3">What type of incident would you like to report?</h3>
          <div className="grid grid-cols-1 gap-3">
            {incidentTypes.map((type) => (
              <Card
                key={type.id}
                className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedType === type.id 
                    ? 'border-primary bg-primary/5' 
                    : 'hover:bg-accent'
                }`}
                onClick={() => setSelectedType(type.id)}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${type.color}`}>
                    {type.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="m-0">{type.label}</h4>
                  </div>
                  {selectedType === type.id && (
                    <Check className="h-5 w-5 text-primary" />
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Details Input */}
        {selectedType && (
          <div className="space-y-4">
            <div>
              <label className="block mb-2">Incident Title *</label>
              <Input
                placeholder="Brief description of the incident"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-2">Detailed Description *</label>
              <Textarea
                placeholder="Please provide as much detail as possible about what happened, when it occurred, and any other relevant information..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
              />
            </div>

            {/* Media Upload */}
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="m-0">Add Photo or Video</h4>
                  <p className="text-sm text-muted-foreground m-0">
                    {hasMedia ? 'Media attached' : 'Optional - Add evidence to support your report'}
                  </p>
                </div>
                <Button
                  variant={hasMedia ? "secondary" : "outline"}
                  onClick={() => setHasMedia(!hasMedia)}
                >
                  {hasMedia ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Added
                    </>
                  ) : (
                    <>
                      <Camera className="h-4 w-4 mr-2" />
                      Add Media
                    </>
                  )}
                </Button>
              </div>
              
              {hasMedia && (
                <div className="mt-3 p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <Upload className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">incident_photo_001.jpg (2.3 MB)</span>
                  </div>
                </div>
              )}
            </Card>

            {/* Location Pin */}
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="m-0">Incident Location</h4>
                  <p className="text-sm text-muted-foreground m-0">
                    {locationPinned 
                      ? 'Custom location pinned' 
                      : 'Using your current location'
                    }
                  </p>
                </div>
                <Button
                  variant={locationPinned ? "secondary" : "outline"}
                  onClick={() => setLocationPinned(!locationPinned)}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  {locationPinned ? 'Custom Pin' : 'Pin Location'}
                </Button>
              </div>
              
              {locationPinned && (
                <div className="mt-3">
                  <Badge variant="outline">
                    <MapPin className="h-3 w-3 mr-1" />
                    Las Ramblas, Barcelona (Custom)
                  </Badge>
                </div>
              )}
            </Card>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !title.trim() || !description.trim()}
                className="w-full"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Submitting Report...
                  </>
                ) : (
                  'Submit Incident Report'
                )}
              </Button>
              
              <p className="text-xs text-muted-foreground text-center mt-2">
                Your report will be submitted to local authorities and emergency services if applicable.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}