import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, handle auth logic here
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                {/* Left Side - Visual */}
                <div className="auth-visual">
                    <div className="visual-content">
                        <h1>WonderStay</h1>
                        <p>Your journey begins with a single click. Join our community of travelers and hosts.</p>
                        <div className="visual-overlay"></div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="auth-form-container">
                    <div className="auth-form-box">
                        <div className="form-header">
                            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                            <p>{isLogin ? 'Enter your details to access your account' : 'Sign up to start exploring unique homestays'}</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <AnimatePresence mode="wait">
                                {!isLogin && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="input-group"
                                    >
                                        <label><User size={18} /> Full Name</label>
                                        <input type="text" placeholder="John Doe" required />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="input-group">
                                <label><Mail size={18} /> Email Address</label>
                                <input type="email" placeholder="name@example.com" required />
                            </div>

                            <div className="input-group">
                                <label><Lock size={18} /> Password</label>
                                <input type="password" placeholder="••••••••" required />
                            </div>

                            {isLogin && (
                                <div className="form-utils">
                                    <label className="checkbox-container">
                                        <input type="checkbox" />
                                        <span>Remember me</span>
                                    </label>
                                    <a href="#" className="forgot-link">Forgot password?</a>
                                </div>
                            )}

                            <button type="submit" className="btn btn-primary auth-btn">
                                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                                <ArrowRight size={20} />
                            </button>
                        </form>

                        <div className="divider">
                            <span>Or continue with</span>
                        </div>

                        <div className="social-auth">
                            <button className="social-btn"><Chrome size={20} /> Google</button>
                            <button className="social-btn"><Github size={20} /> Github</button>
                        </div>

                        <div className="auth-footer">
                            <p>
                                {isLogin ? "Don't have an account?" : "Already have an account?"}
                                <button onClick={() => setIsLogin(!isLogin)} className="toggle-auth">
                                    {isLogin ? 'Sign Up' : 'Log In'}
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--bg);
          padding: 20px;
          margin-top: -100px; /* Counter main padding */
        }

        .auth-container {
          display: flex;
          width: 1000px;
          min-height: 650px;
          background: white;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }

        .auth-visual {
          flex: 1;
          background: url('https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1000&q=80');
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          padding: 60px;
          color: white;
        }

        @media (max-width: 850px) {
          .auth-visual { display: none; }
          .auth-container { width: 500px; }
        }

        .visual-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(45, 90, 39, 0.8), rgba(212, 163, 115, 0.6));
          z-index: 1;
        }

        .visual-content {
          position: relative;
          z-index: 2;
        }

        .visual-content h1 { font-size: 3rem; margin-bottom: 20px; }
        .visual-content p { font-size: 1.2rem; opacity: 0.9; line-height: 1.5; }

        .auth-form-container {
          flex: 1.2;
          padding: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .auth-form-box { width: 100%; max-width: 400px; }

        .form-header { margin-bottom: 40px; }
        .form-header h2 { font-size: 2rem; color: var(--primary); margin-bottom: 8px; }
        .form-header p { color: var(--text-muted); }

        .input-group { margin-bottom: 20px; }
        .input-group label { 
          display: flex; 
          align-items: center; 
          gap: 8px; 
          font-weight: 600; 
          font-size: 0.9rem; 
          margin-bottom: 8px; 
          color: var(--text);
        }

        .input-group input {
          width: 100%;
          padding: 14px 18px;
          border-radius: 12px;
          border: 1.5px solid #eee;
          outline: none;
          transition: var(--transition);
          font-family: inherit;
        }

        .input-group input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(45, 90, 39, 0.1);
        }

        .form-utils {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          font-size: 0.9rem;
        }

        .checkbox-container { display: flex; align-items: center; gap: 8px; cursor: pointer; }
        .forgot-link { color: var(--primary); font-weight: 600; }

        .auth-btn {
          width: 100%;
          justify-content: center;
          padding: 16px;
          font-size: 1rem;
          margin-bottom: 30px;
        }

        .divider {
          position: relative;
          text-align: center;
          margin-bottom: 30px;
        }

        .divider::before, .divider::after {
          content: "";
          position: absolute;
          top: 50%;
          width: 30%;
          height: 1px;
          background: #eee;
        }

        .divider::before { left: 0; }
        .divider::after { right: 0; }
        .divider span { color: var(--text-muted); font-size: 0.85rem; padding: 0 10px; background: white; }

        .social-auth { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 40px; }
        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px;
          border-radius: 12px;
          border: 1.5px solid #eee;
          background: white;
          font-weight: 600;
          color: var(--text);
          transition: var(--transition);
        }

        .social-btn:hover { background: #f9f9f9; border-color: #ddd; }

        .auth-footer { text-align: center; color: var(--text-muted); }
        .toggle-auth {
          background: none;
          color: var(--primary);
          font-weight: 700;
          margin-left: 8px;
          font-size: 0.95rem;
        }

        .toggle-auth:hover { text-decoration: underline; }
      `}</style>
        </div>
    );
};

export default Auth;
