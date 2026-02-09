import React from 'react';

const BackgroundAnimation = () => {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-primary">
            {/* Static Gradient Overlay */}
            <div
                className="absolute inset-0 opacity-[0.2]"
                style={{
                    background: 'radial-gradient(circle at 50% 50%, #10b981 0%, transparent 50%)',
                    filter: 'blur(100px)',
                    transform: 'scale(1.5)',
                }}
            />

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.2]"
                style={{
                    backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />
        </div>
    );
};

export default BackgroundAnimation;
