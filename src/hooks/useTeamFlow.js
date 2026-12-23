import { useContext } from 'react';
import { TeamFlowContext } from '../context/TeamFlowContext';

export function useTeamFlow() {
  const context = useContext(TeamFlowContext);
  if (!context) {
    throw new Error('useTeamFlow must be used inside a <TeamFlowProvider>');
  }
  return context;
}