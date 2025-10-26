import React from 'react';

const ProgressBar = ({ progress }) => {
    return (
        <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '2px' }}>
            <div
                style={{
                    width: `${progress}%`,
                    height: '20px',
                    backgroundColor: '#4f46e5', // Indigo color
                    borderRadius: '2px',
                    transition: 'width 0.5s ease-in-out'
                }}
            ></div>
        </div>
    );
};

export default ProgressBar;