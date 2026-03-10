import { useState, useEffect } from 'react';

export function useService(service) {
  const [, setTick] = useState(0);

  useEffect(() => {
    // Force re-render whenever the service broadcasts a change
    return service.subscribe(() => setTick(t => t + 1));
  }, [service]);

  return service;
}

// import { useState, useEffect } from 'react';

// export function useService(service) {
//   // We use a dummy state just to force a re-render of the component
//   const [, setTick] = useState(0);

//   useEffect(() => {
//     // Subscribe to the service
//     const unsubscribe = service.subscribe(() => {
//       // When the service says "I changed", we increment the tick
//       // This forces the CityManager to re-render
//       setTick(tick => tick + 1);
//     });

//     return () => unsubscribe();
//   }, [service]);

//   return service;
// }