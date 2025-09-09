import React from 'react';
import { User, Mail, Phone, Lock } from 'lucide-react';

interface HomeScreenProps {
  onLogin: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onLogin }) => {
  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
      style={{backgroundImage: "url('https://images.unsplash.com/photo-1612452372290-2d8de3928113?q=80&w=1920&auto=format&fit=crop')"}}
    >
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      
      <div className="relative z-10 max-w-md w-full text-white text-center">
        <div 
            className="bg-slate-900 bg-opacity-80 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-yellow-500/30 animate-fade-in-up"
            style={{ animationDelay: '0.2s', opacity: 0 }}
        >
          <h1 className="text-4xl font-extrabold text-yellow-400 uppercase tracking-wider">
            Thrifting for Riches
          </h1>
          <p className="text-gray-300 mt-2 font-medium">
            Join the 5-Day Challenge to Become a Thrift Boss
          </p>

          <form className="mt-8 space-y-4 text-left">
            <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input type="text" placeholder="Full Name" className="w-full bg-slate-800/70 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition" />
            </div>
            <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input type="email" placeholder="Email Address" className="w-full bg-slate-800/70 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition" />
            </div>
             <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input type="tel" placeholder="Phone Number" className="w-full bg-slate-800/70 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition" />
            </div>
            <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input type="password" placeholder="Password" className="w-full bg-slate-800/70 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition" />
            </div>

            <button
                type="button"
                onClick={onLogin}
                className="w-full mt-6 py-3 bg-yellow-500 text-slate-900 font-bold text-lg rounded-lg shadow-lg hover:bg-yellow-400 transition-transform transform hover:scale-105"
            >
                Sign Up & Begin Course
            </button>
          </form>
          
          <p className="text-sm text-slate-400 mt-6">
            Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); onLogin(); }} className="font-semibold text-yellow-400 hover:underline">Log In</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
