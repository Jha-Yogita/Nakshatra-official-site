import React from 'react';

const MathPattern = ({ opacity = 0.3, className = "" }) => {
    // Encoded SVG pattern with common math symbols
    // Replaced physics equations with Math: Taylor series, Limits, Quadratic, Euler, etc.
    const svgString = `
        <svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
            <style>text { font-family: 'Times New Roman', serif; font-style: italic; font-weight: bold; fill: #00fff7; }</style>
            <text x="30" y="50" font-size="20" opacity="0.3">f(x) = ∑ cₙ(x-a)ⁿ</text>
            <text x="180" y="80" font-size="32" opacity="0.2">∫</text>
            <text x="50" y="150" font-size="28" opacity="0.2">π</text>
            <text x="150" y="200" font-size="24" opacity="0.3">e^{iπ} + 1 = 0</text>
            <text x="220" y="50" font-size="26" opacity="0.2">∑</text>
            <text x="40" y="250" font-size="18" opacity="0.3">x = (-b±√D)/2a</text>
            <text x="200" y="280" font-size="24" opacity="0.2">lim_{x→a}</text>
            <text x="250" y="130" font-size="20" opacity="0.2">sin² + cos² = 1</text>
            <text x="100" y="100" font-size="20" opacity="0.15">∇ × F</text>
        </svg>
    `.replace(/\n/g, '').trim();

    const bgImage = `url("data:image/svg+xml,${encodeURIComponent(svgString)}")`;

    return (
        <div 
            className={`absolute inset-0 pointer-events-none z-0 ${className}`}
            style={{ 
                backgroundImage: bgImage, 
                backgroundSize: '300px 300px',
                opacity: opacity
            }}
        />
    );
};

export default MathPattern;