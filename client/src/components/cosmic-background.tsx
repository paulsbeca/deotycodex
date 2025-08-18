import { useEffect } from "react";

export default function CosmicBackground() {
  useEffect(() => {
    const createStarField = () => {
      const starField = document.getElementById('starField');
      if (!starField) return;
      
      // Clear existing stars
      starField.innerHTML = '';
      
      const starCount = 150;
      
      for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.position = 'absolute';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.animation = `twinkle ${3 + Math.random() * 2}s infinite`;
        star.style.animationDelay = Math.random() * 3 + 's';
        starField.appendChild(star);
      }
    };

    createStarField();
    
    // Recreate stars on window resize
    const handleResize = () => createStarField();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Animated Star Field */}
      <div 
        className="stars fixed inset-0 pointer-events-none z-[1]" 
        id="starField"
        data-testid="cosmic-starfield"
      />
      
      {/* Cosmic Gradient Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[2]">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_left,rgba(147,51,234,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,rgba(79,70,229,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,transparent_50%)]" />
      </div>
    </>
  );
}
