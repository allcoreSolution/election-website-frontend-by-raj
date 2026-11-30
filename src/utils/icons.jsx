import * as L from 'lucide-react';
export const Icon = ({ name, ...p }) => {
  const C = L[name] || L.Target;
  return <C {...p} />;
};
