import React from 'react';
import styles from './AuthLayout.module.css';

export default function AuthLayout({ children }) {
  return (
    <div className={styles.authWrapper}>
      <div className={styles.curve}>
        <svg viewBox="0 0 1440 320" className="w-full h-auto">
          <path
            fill="#1f2a3c"
            d="M0,256L48,240C96,224,192,192,288,197.3C384,203,480,245,576,261.3C672,277,768,267,864,245.3C960,224,1056,192,1152,170.7C1248,149,1344,139,1392,133.3L1440,128V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z"
          ></path>
        </svg>
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
