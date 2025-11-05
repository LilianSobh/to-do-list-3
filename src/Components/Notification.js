import React, { forwardRef } from 'react';

const Notification = forwardRef(({ show, message }, ref) => {
return (
    <div ref={ref} className={`notification ${show ? 'show' : ''}`}>
    {message}
    </div>
);
})

export default Notification;
