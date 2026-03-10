import { TransactionDataProvider } from './TransactionDataProvider';
// List them in order of dependency
const providers = [
  TransactionDataProvider
];
// export function DomainProviders({ children }) {
//   return (    
//       <TransactionDataProvider>
//         {children}
//       </TransactionDataProvider>    
//   );
// }
export function DomainProviders({ children }) {
  // This 'reduces' the array into a single nested component tree
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>;
  }, children);
}