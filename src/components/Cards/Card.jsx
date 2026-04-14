import React, { forwardRef } from 'react';

const Card = forwardRef(({ cardHeader, cardBody, cardFooter, className, ...props }, ref) => {
    return (
        <div ref={ref} className={className} {...props}>
            {cardHeader}
            {cardBody}
            {cardFooter}
        </div>
    );
});

export default Card;