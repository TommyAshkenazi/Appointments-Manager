import React from 'react';

const VStack = ({ children, spacing = 0, style = {}, ...props }) => {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: `${spacing}px`,
                ...style,
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export default VStack;
