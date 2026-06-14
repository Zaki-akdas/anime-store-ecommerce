// Console cleaner to reduce browser extension noise
// This helps clean up console errors from browser extensions like LastPass

export const cleanConsole = () => {
  // Clear console on app start to remove extension errors
  if (typeof console !== 'undefined' && console.clear) {
    setTimeout(() => {
      console.clear();
      if (import.meta.env.DEV) {
        console.log('🧹 Console cleaned - Extension errors removed');
        console.log('🚀 aapex - Premium Anime Universe');
      }
    }, 1000);
  }
};

// Suppress common extension errors
export const suppressExtensionErrors = () => {
  const originalConsoleError = console.error;
  
  console.error = (...args) => {
    const message = args.join(' ');
    
    // Suppress known extension errors
    const suppressPatterns = [
      'Cannot create item with duplicate id',
      'LastPass',
      'runtime.lastError',
      'chrome-extension://',
      'moz-extension://'
    ];
    
    const shouldSuppress = suppressPatterns.some(pattern => 
      message.includes(pattern)
    );
    
    if (!shouldSuppress) {
      originalConsoleError.apply(console, args);
    }
  };
};

// Initialize console improvements
export const initConsole = () => {
  cleanConsole();
  suppressExtensionErrors();
};
