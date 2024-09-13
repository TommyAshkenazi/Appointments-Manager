import React from 'react';

const HStack = ({ children, spacing = 0, style = {}, ...props }) => {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'row',
                gap: `${spacing}px`,
                ...style,
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export default HStack;
