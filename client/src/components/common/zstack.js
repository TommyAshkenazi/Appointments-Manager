import React from 'react';

const ZStack = ({ children, style = {}, ...props }) => {
    return (
        <div
            style={{
                position: 'relative',
                ...style,
            }}
            {...props}
        >
            {React.Children.map(children, (child, index) => (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
                    {child}
                </div>
            ))}
        </div>
    );
};

export default ZStack;
