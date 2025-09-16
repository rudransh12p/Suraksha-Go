import React, { useState, useEffect } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { SafetyMap } from './components/SafetyMap';
import { IncidentReport } from './components/IncidentReport';
import { DigitalID } from './components/DigitalID';
import { EmergencyContacts } from './components/EmergencyContacts';
import { LoginScreen } from './components/LoginScreen';
import { supabase } from './utils/supabase/client';

export type Screen = 'home' | 'map' | 'incident' | 'digitalId' | 'contacts';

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

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (session && session.user) {
          setUser(session.user as User);
          setSession(session as Session);
        }
      } catch (error) {
        console.error('Session check error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session && session.user) {
          setUser(session.user as User);
          setSession(session as Session);
        } else {
          setUser(null);
          setSession(null);
        }
        setIsLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleAuthSuccess = (authUser: User, authSession: Session) => {
    setUser(authUser);
    setSession(authSession);
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setSession(null);
      setCurrentScreen('home');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Show loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading TouristSafe...</p>
        </div>
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!user || !session) {
    return <LoginScreen onAuthSuccess={handleAuthSuccess} />;
  }

  // Show main app screens for authenticated users
  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} user={user} onSignOut={handleSignOut} />;
      case 'map':
        return <SafetyMap onNavigate={setCurrentScreen} />;
      case 'incident':
        return <IncidentReport onNavigate={setCurrentScreen} user={user} session={session} />;
      case 'digitalId':
        return <DigitalID onNavigate={setCurrentScreen} user={user} />;
      case 'contacts':
        return <EmergencyContacts onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} user={user} onSignOut={handleSignOut} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}
    </div>
  );
}