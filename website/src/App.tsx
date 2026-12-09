import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { LiveSupport } from './components/LiveSupport';
import { UserProfile } from './components/UserProfile';
import { TechnicianPanel } from './components/TechnicianPanel';
import { AllTechnicians } from './components/AllTechnicians';
import { SessionsHistory } from './components/SessionsHistory';
import { Navigation } from './components/Navigation';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';
import { ForgotPassword } from './components/ForgotPassword';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { HelpSupport } from './components/HelpSupport';
import { TermsConditions } from './components/TermsConditions';
import { EditProfile } from './components/EditProfile';
import { BookingForm } from './components/BookingForm';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogPost } from './components/BlogPost';

// Update app title and icon
if (typeof document !== 'undefined') {
  document.title = 'ALRAWANE - منصة الدعم التقني عن بُعد';
  
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "https://raw.githubusercontent.com/user-attachments/assets/13c740b8-7f5d-b7aa-7649-829ceb183f72";
  document.head.appendChild(link);
}


export type UserType = 'senior' | 'technician';
export type Specialty = 'networks' | 'systems' | 'phones' | 'software' | 'hardware' | 'all';

export interface User {
  id: string;
  name: string;
  type: UserType;
  photoURL: string;
  email: string;
}

export interface Technician {
  id: string;
  name: string;
  photoURL: string;
  specialty: Specialty;
  rating: number;
  completedSessions: number;
  isAvailable: boolean;
  specialtyLabel: string;
}

export interface Session {
  id: string;
  date: string;
  time: string;
  duration: string;
  technicianName: string;
  technicianPhoto: string;
  issue: string;
  status: 'scheduled' | 'in-progress' | 'completed';
  priority?: 'low' | 'medium' | 'high';
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'blog' | 'blog-post' | 'dashboard' | 'request-support' | 'booking-form' | 'technicians' | 'sessions' | 'profile' | 'login' | 'signup' | 'forgot-password' | 'privacy-policy' | 'help-support' | 'terms-conditions' | 'edit-profile'>('landing');
  const [userType] = useState<UserType>('senior');
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string | undefined>(undefined);
  const [selectedBlogPost, setSelectedBlogPost] = useState<string | undefined>(undefined);

  // بيانات المستخدم التجريبية
  const user: User = {
    id: '1',
    name: 'أحمد محمد السالم',
    type: 'senior',
    photoURL: 'https://images.unsplash.com/photo-1647748530961-4f3a5d47160b?w=400&h=400&fit=crop',
    email: 'demo@alrawaneentreprises.shop'
  };

  const technicians: Technician[] = [
    {
      id: '1',
      name: 'سارة أحمد المطيري',
      photoURL: 'https://images.unsplash.com/photo-1765833468912-56ca0afa0c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWRkbGUlMjBlYXN0ZXJuJTIwdGVjaCUyMHN1cHBvcnQlMjB3b21hbnxlbnwxfHx8fDE3NzI2MzI5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'networks',
      specialtyLabel: 'شبكات وإنترنت',
      rating: 4.9,
      completedSessions: 245,
      isAvailable: true
    },
    {
      id: '2',
      name: 'محمد عبدالله الشمري',
      photoURL: 'https://images.unsplash.com/photo-1671370797438-8c6307a5f105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWRkbGUlMjBlYXN0ZXJuJTIwdGVjaCUyMHNwZWNpYWxpc3QlMjBtYW58ZW58MXx8fHwxNzcyNjMyOTM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'systems',
      specialtyLabel: 'أنظمة تشغيل',
      rating: 4.8,
      completedSessions: 198,
      isAvailable: true
    },
    {
      id: '3',
      name: 'فاطمة حسن القحطاني',
      photoURL: 'https://images.unsplash.com/photo-1659353220597-71b8c6a56259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNoJTIwc3VwcG9ydCUyMHNwZWNpYWxpc3QlMjB3b21hbnxlbnwxfHx8fDE3NzI2MzI5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'phones',
      specialtyLabel: 'هواتف ذكية',
      rating: 5.0,
      completedSessions: 312,
      isAvailable: false
    },
    {
      id: '4',
      name: 'خالد عمر الدوسري',
      photoURL: 'https://images.unsplash.com/photo-1660074127797-1c429fbb8cd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBJVCUyMHRlY2huaWNpYW4lMjBtYW58ZW58MXx8fHwxNzcyNjMyOTM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'software',
      specialtyLabel: 'برمجيات وتطبيقات',
      rating: 4.7,
      completedSessions: 167,
      isAvailable: true
    },
    {
      id: '5',
      name: 'نورة سعيد العتيبي',
      photoURL: 'https://images.unsplash.com/photo-1715866558475-d2543c67a840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNoJTIwc3VwcG9ydCUyMHBlcnNvbiUyMGhlYWRzaG90fGVufDF8fHx8MTc3MjYzMjkzNXww&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'hardware',
      specialtyLabel: 'أجهزة وطابعات',
      rating: 4.9,
      completedSessions: 203,
      isAvailable: true
    },
    {
      id: '6',
      name: 'عبدالرحمن فهد الغامدي',
      photoURL: 'https://images.unsplash.com/photo-1758691463393-a2aa9900af8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNobm9sb2d5JTIwc3BlY2lhbGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjYzMjkzNXww&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'networks',
      specialtyLabel: 'شبكات وإنترنت',
      rating: 4.8,
      completedSessions: 189,
      isAvailable: true
    }
  ];

  const sessions: Session[] = [
    {
      id: '1',
      date: 'اليوم',
      time: '2:00 م',
      duration: '30 دقيقة',
      technicianName: 'سارة أحمد المطيري',
      technicianPhoto: 'https://images.unsplash.com/photo-1765833468912-56ca0afa0c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWRkbGUlMjBlYXN0ZXJuJTIwdGVjaCUyMHN1cHBvcnQlMjB3b21hbnxlbnwxfHx8fDE3NzI2MzI5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      issue: 'إعداد الطابعة الجديدة',
      status: 'scheduled',
      priority: 'medium'
    },
    {
      id: '2',
      date: 'اليوم',
      time: '4:30 م',
      duration: '45 دقيقة',
      technicianName: 'محمد عبدالله الشمري',
      technicianPhoto: 'https://images.unsplash.com/photo-1671370797438-8c6307a5f105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWRkbGUlMjBlYXN0ZXJuJTIwdGVjaCUyMHNwZWNpYWxpc3QlMjBtYW58ZW58MXx8fHwxNzcyNjMyOTM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      issue: 'ضبط عدادات البري الإلكتروني',
      status: 'scheduled',
      priority: 'low'
    },
    {
      id: '3',
      date: 'أمس',
      time: '10:00 ص',
      duration: '25 دقيقة',
      technicianName: 'سارة أحمد المطيري',
      technicianPhoto: 'https://images.unsplash.com/photo-1765833468912-56ca0afa0c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWRkbGUlMjBlYXN0ZXJuJTIwdGVjaCUyMHN1cHBvcnQlMjB3b21hbnxlbnwxfHx8fDE3NzI2MzI5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      issue: 'تحديث نظام التابلت',
      status: 'completed'
    },
    {
      id: '4',
      date: 'منذ يومين',
      time: '3:00 م',
      duration: '40 دقيقة',
      technicianName: 'خالد عمر الدوسري',
      technicianPhoto: 'https://images.unsplash.com/photo-1660074127797-1c429fbb8cd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBJVCUyMHRlY2huaWNpYW4lMjBtYW58ZW58MXx8fHwxNzcyNjMyOTM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      issue: 'مشكلة في تطبيق الواتساب',
      status: 'completed'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" dir="rtl">
      {/* Signature flowing background elements */}
      {!['landing', 'blog', 'blog-post'].includes(currentScreen) && (
        <>
          <div className="flowing-bg animate-float" />
          <div className="flowing-bg-2" style={{ animationDelay: '1s' }} />
          <div className="flowing-bg-3 animate-float" style={{ animationDelay: '2s' }} />
        </>
      )}

      {/* Landing Page */}
      {currentScreen === 'landing' && (
        <LandingPage 
          onGetStarted={() => setCurrentScreen('login')}
          onNavigateToBlog={() => setCurrentScreen('blog')}
        />
      )}

      {/* Blog */}
      {currentScreen === 'blog' && (
        <Blog 
          onBack={() => setCurrentScreen('landing')}
          onSelectPost={(postId) => {
            setSelectedBlogPost(postId);
            setCurrentScreen('blog-post');
          }}
        />
      )}

      {/* Blog Post */}
      {currentScreen === 'blog-post' && selectedBlogPost && (
        <BlogPost 
          postId={selectedBlogPost}
          onBack={() => setCurrentScreen('blog')}
        />
      )}

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[440px] mx-auto pb-32">
        {currentScreen === 'dashboard' && (
          <Dashboard 
            user={user}
            sessions={sessions}
            technicians={technicians}
            onRequestHelp={() => {
              setSelectedTechnicianId(undefined);
              setCurrentScreen('booking-form');
            }}
            onViewProfile={() => setCurrentScreen('profile')}
            onViewAllTechnicians={() => setCurrentScreen('technicians')}
          />
        )}
        
        {currentScreen === 'booking-form' && (
          <BookingForm 
            technicians={technicians}
            preSelectedTechnicianId={selectedTechnicianId}
            onBack={() => {
              setSelectedTechnicianId(undefined);
              setCurrentScreen('dashboard');
            }}
            onSubmit={(booking) => {
              console.log('Booking submitted:', booking);
              alert('تم إرسال طلب الحجز بنجاح! سيتم التواصل معك قريباً.');
              setSelectedTechnicianId(undefined);
              setCurrentScreen('dashboard');
            }}
          />
        )}

        {currentScreen === 'request-support' && (
          <LiveSupport 
            onEndCall={() => setCurrentScreen('dashboard')}
            technicianName="سارة أحمد المطيري"
            technicianPhoto="https://images.unsplash.com/photo-1765833468912-56ca0afa0c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtaWRkbGUlMjBlYXN0ZXJuJTIwdGVjaCUyMHN1cHBvcnQlMjB3b21hbnxlbnwxfHx8fDE3NzI2MzI5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          />
        )}

        {currentScreen === 'technicians' && (
          <AllTechnicians 
            technicians={technicians}
            onBack={() => setCurrentScreen('dashboard')}
            onRequestSession={(techId) => {
              console.log('Request session with:', techId);
              setSelectedTechnicianId(techId);
              setCurrentScreen('booking-form');
            }}
          />
        )}

        {currentScreen === 'sessions' && (
          <SessionsHistory 
            sessions={sessions}
            onBack={() => setCurrentScreen('dashboard')}
          />
        )}
        
        {currentScreen === 'profile' && (
          <UserProfile 
            onBack={() => setCurrentScreen('dashboard')}
            onLogout={() => setCurrentScreen('login')}
            onDeleteAccount={() => {
              alert('تم حذف الحساب بنجاح');
              setCurrentScreen('login');
            }}
            onNavigateToPrivacy={() => setCurrentScreen('privacy-policy')}
            onNavigateToHelp={() => setCurrentScreen('help-support')}
            onNavigateToTerms={() => setCurrentScreen('terms-conditions')}
            onNavigateToEdit={() => setCurrentScreen('edit-profile')}
          />
        )}
        
        {currentScreen === 'login' && (
          <Login 
            onLogin={() => setCurrentScreen('dashboard')}
            onNavigateToSignup={() => setCurrentScreen('signup')}
            onNavigateToForgotPassword={() => setCurrentScreen('forgot-password')}
            onBackToLanding={() => setCurrentScreen('landing')}
          />
        )}
        
        {currentScreen === 'signup' && (
          <SignUp 
            onSignUp={() => setCurrentScreen('login')}
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        )}
        
        {currentScreen === 'forgot-password' && (
          <ForgotPassword 
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        )}
        
        {currentScreen === 'privacy-policy' && (
          <PrivacyPolicy 
            onBack={() => setCurrentScreen('profile')}
          />
        )}
        
        {currentScreen === 'help-support' && (
          <HelpSupport 
            onBack={() => setCurrentScreen('profile')}
          />
        )}
        
        {currentScreen === 'terms-conditions' && (
          <TermsConditions 
            onBack={() => setCurrentScreen('profile')}
          />
        )}
        
        {currentScreen === 'edit-profile' && (
          <EditProfile 
            onBack={() => setCurrentScreen('profile')}
            onSave={(data) => {
              console.log('Saved data:', data);
            }}
          />
        )}
      </div>

      {/* Bottom Navigation */}
      {!['landing', 'blog', 'blog-post', 'login', 'signup', 'forgot-password', 'privacy-policy', 'help-support', 'terms-conditions', 'edit-profile'].includes(currentScreen) && (
        <div className="relative z-10 max-w-[440px] mx-auto">
          <Navigation 
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            userType={userType}
          />
        </div>
      )}
    </div>
  );
}
