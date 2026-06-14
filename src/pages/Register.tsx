import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User,
  ArrowRight,
  Shield,
  CheckCircle,
  Chrome,
  Facebook,
  Apple,
  Loader2,
  Star,
  Gift
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { startGoogleOAuthRedirect } from '../services/authApi';

const Register = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [oauthError, setOauthError] = useState<string | null>(null);
  
  const { setUser } = useAppStore();

  useEffect(() => {
    // Epic entrance animations
    const tl = gsap.timeline({ delay: 0.2 });
    
    // Container slide in
    tl.fromTo(containerRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
    )
    // Left panel animation
    .fromTo(leftPanelRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.6'
    )
    // Form elements staggered animation
    .fromTo('.form-element',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)', stagger: 0.08 },
      '-=0.8'
    )
    // Floating elements
    .fromTo('.floating-element',
      { y: 20, opacity: 0, rotation: -10 },
      { y: 0, opacity: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)', stagger: 0.2 },
      '-=0.4'
    );

    // Continuous floating animation
    gsap.to('.float-1', {
      y: -12,
      duration: 3.5,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    gsap.to('.float-2', {
      y: -18,
      duration: 4.5,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      delay: 1.5
    });

    gsap.to('.float-3', {
      y: -10,
      duration: 2.8,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      delay: 2.2
    });

    return () => {
      tl.kill();
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      alert('Please accept the Terms of Service and Privacy Policy');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setIsLoading(true);

    // Animate form submission
    gsap.to(formRef.current, {
      scale: 0.98,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out'
    });

    // Simulate API call
    setTimeout(() => {
      // Mock successful registration
      setUser({
        id: '1',
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      });

      // Success animation
      gsap.to(formRef.current, {
        scale: 1.02,
        duration: 0.3,
        ease: 'back.out(1.7)',
        onComplete: () => {
          navigate('/');
        }
      });
      
      setIsLoading(false);
    }, 2000);
  };

  const handleSocialRegister = (provider: string) => {
    // Animate button click
    gsap.to(`.${provider}-btn`, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out'
    });
    
    if (provider === 'google') {
      setOauthError(null);
      setOauthLoading(true);
      startGoogleOAuthRedirect();
      return;
    }
    console.log(`Register with ${provider}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4 pt-20">
      <div 
        ref={containerRef}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row">
          
          {/* Left Panel - Branding & Benefits */}
          <div 
            ref={leftPanelRef}
            className="lg:w-1/2 bg-gradient-to-br from-purple-600 via-purple-700 to-blue-700 p-8 lg:p-12 text-white relative overflow-hidden"
          >
            {/* Background Decorations */}
            <div className="absolute inset-0 opacity-10">
              <div className="floating-element float-1 absolute top-16 left-8 w-24 h-24 bg-white rounded-full"></div>
              <div className="floating-element float-2 absolute top-36 right-12 w-18 h-18 bg-white rounded-2xl rotate-45"></div>
              <div className="floating-element float-3 absolute bottom-28 left-16 w-14 h-14 bg-white rounded-full"></div>
              <div className="floating-element float-1 absolute bottom-16 right-6 w-28 h-28 bg-white rounded-2xl rotate-12"></div>
              <div className="floating-element float-2 absolute top-1/2 left-4 w-10 h-10 bg-white rounded-lg"></div>
            </div>

            <div className="relative z-10">
              {/* Logo */}
              <div className="form-element flex items-center space-x-3 mb-8">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <Gift className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-black">AnimeStore</h1>
                  <p className="text-purple-200 text-sm font-medium">Join the Community</p>
                </div>
              </div>

              {/* Welcome Message */}
              <div className="form-element mb-12">
                <h2 className="text-4xl lg:text-5xl font-black mb-4 leading-tight">
                  Start Your Journey!
                </h2>
                <p className="text-purple-100 text-lg leading-relaxed">
                  Create your account and unlock exclusive anime collections, special discounts, and connect with fellow otaku worldwide.
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-6">
                <div className="form-element flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Gift className="w-6 h-6 text-pink-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Welcome Bonus</h3>
                    <p className="text-purple-200">Get 20% off your first order + free shipping</p>
                  </div>
                </div>
                
                <div className="form-element flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">VIP Membership</h3>
                    <p className="text-purple-200">Early access to limited editions and pre-orders</p>
                  </div>
                </div>
                
                <div className="form-element flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Community Access</h3>
                    <p className="text-purple-200">Join exclusive anime forums and events</p>
                  </div>
                </div>

                <div className="form-element flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Secure Account</h3>
                    <p className="text-purple-200">Bank-level security and data protection</p>
                  </div>
                </div>
              </div>

              {/* New Member Offer */}
              <div className="form-element mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="flex items-center space-x-3 mb-3">
                  <Gift className="w-6 h-6 text-pink-300" />
                  <h3 className="font-bold text-lg">Limited Time Offer!</h3>
                </div>
                <p className="text-purple-100 text-sm leading-relaxed">
                  New members get a FREE limited edition figure when they make their first purchase over $100. 
                  <span className="font-bold text-pink-300"> Offer expires in 7 days!</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Registration Form */}
          <div className="lg:w-1/2 p-8 lg:p-12">
            <div ref={formRef}>
              {/* Header */}
              <div className="form-element text-center mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-2">Create Account</h3>
                <p className="text-gray-600">Join thousands of anime enthusiasts worldwide</p>
              </div>

              {/* Social Registration */}
              <div className="form-element space-y-3 mb-8">
                <button
                  type="button"
                  onClick={() => handleSocialRegister('google')}
                  disabled={oauthLoading}
                  className={`google-btn w-full flex items-center justify-center space-x-3 py-3 px-4 border-2 rounded-xl transition-all duration-200 group ${oauthLoading ? 'border-gray-300 bg-gray-50 cursor-not-allowed' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
                >
                  <Chrome className={`w-5 h-5 ${oauthLoading ? 'text-gray-400' : 'text-gray-600 group-hover:text-blue-600'} transition-colors`} />
                  <span className="font-semibold text-gray-700 group-hover:text-gray-900">{oauthLoading ? 'Redirecting to Google…' : 'Continue with Google'}</span>
                </button>
                {oauthError && (
                  <div className="text-sm text-red-600">{oauthError}</div>
                )}
                
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSocialRegister('facebook')}
                    className="facebook-btn flex items-center justify-center space-x-2 py-3 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-200"
                  >
                    <Facebook className="w-4 h-4" />
                    <span className="font-semibold text-sm">Facebook</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => handleSocialRegister('apple')}
                    className="apple-btn flex items-center justify-center space-x-2 py-3 px-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors duration-200"
                  >
                    <Apple className="w-4 h-4" />
                    <span className="font-semibold text-sm">Apple</span>
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="form-element relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">Or register with email</span>
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name Fields */}
                <div className="form-element grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-bold text-gray-900 mb-2">
                      First Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="First name"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-bold text-gray-900 mb-2">
                      Last Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="Last name"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Email Input */}
                <div className="form-element">
                  <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Password Fields */}
                <div className="form-element grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="password" className="block text-sm font-bold text-gray-900 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="Password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-900 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="Confirm"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="form-element space-y-3">
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded mt-0.5"
                      required
                    />
                    <span className="text-sm text-gray-700 leading-relaxed">
                      I agree to the{' '}
                      <Link to="/terms" className="text-purple-600 hover:text-purple-700 font-semibold">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy" className="text-purple-600 hover:text-purple-700 font-semibold">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                  
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={newsletter}
                      onChange={(e) => setNewsletter(e.target.checked)}
                      className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded mt-0.5"
                    />
                    <span className="text-sm text-gray-700 leading-relaxed">
                      Subscribe to our newsletter for exclusive deals and anime updates
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="form-element">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-purple-500/50 transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Creating Account...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2">
                        <span>Create Account</span>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    )}
                  </button>
                </div>
              </form>

              {/* Sign In Link */}
              <div className="form-element text-center mt-6">
                <p className="text-gray-600">
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    className="text-purple-600 hover:text-purple-700 font-bold transition-colors"
                  >
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
