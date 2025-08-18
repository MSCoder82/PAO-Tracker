import { supabase } from './supabaseClient.js';

export async function createUnit(name) {
  return supabase.from('units').insert({ name });
}

export async function createUser(email, unitId) {
  return supabase.from('users').insert({ email, unit_id: unitId });
}

export function subscribeToUnitUsers(unitId, callback) {
  return supabase
    .channel('users')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'users', filter: `unit_id=eq.${unitId}` },
      payload => callback(payload)
    )
    .subscribe();
}
