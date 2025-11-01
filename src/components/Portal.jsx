import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const Portal = ({ children }) => {
  // This state is used to ensure the portal target is available on the client-side
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // When the component unmounts, we set mounted to false
    return () => setMounted(false);
  }, []);

  // We only render the portal if the component is mounted on the client
  // This avoids issues with Server-Side Rendering (SSR)
  return mounted
    ? createPortal(children, document.querySelector("#portal-root"))
    : null;
};

export default Portal;