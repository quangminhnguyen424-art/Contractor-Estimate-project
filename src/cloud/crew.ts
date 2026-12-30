// The time clock on the server (supabase/migrations/…_time_clock.sql). Times are the server's; the app only asks.
import { useCallback, useEffect, useState } from 'react';

import type { Shift } from '@/engine/timeclock';
import { supabase } from './client';
import type { Place } from './where';

export type Crew =
  | { role: 'crew'; name: string; consented: boolean }
  | { role: 'boss'; consented: true; members: { worker: string; name: string }[]; invites: { code: string; name: string }[] };
export interface JobSite { job_id: string; name: string; address: string; lat: number | null; lng: number | null }

async function rpc<T>(name: string, args?: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.rpc(name, args);
  if (error) throw new Error(error.message || 'Something went wrong. Try again.');
  return data as T;
}
export const myCrew = () => rpc<Crew>('my_crew');
export const inviteEmployee = (name: string) => rpc<string>('crew_invite', { p_name: name });
export const cancelEmployeeInvite = (code: string) => rpc<void>('crew_cancel', { p_code: code });
export const joinCrew = async (code: string, name: string) => { await rpc<void>('crew_join', { p_code: code, p_name: name }); changed(); };
export const agreeToLocation = () => rpc<void>('crew_consent');
export const removeEmployee = (worker: string) => rpc<void>('crew_remove', { p_worker: worker });
export const leaveCrew = async () => { await rpc<void>('crew_leave'); changed(); };
export const clockIn = (job: { id: string; name: string }, at: Place | null) => rpc<string>('clock_in', { p_job: job.id, p_job_name: job.name, p_lat: at?.lat ?? null, p_lng: at?.lng ?? null, p_acc: at?.acc ?? null });
export const clockBreak = () => rpc<void>('clock_break');
export const clockOut = (at: Place | null) => rpc<void>('clock_out', { p_lat: at?.lat ?? null, p_lng: at?.lng ?? null, p_acc: at?.acc ?? null });
export const setSites = (sites: { id: string; name: string; address: string; lat: number | null; lng: number | null }[]) => rpc<void>('crew_sites_set', { p_sites: sites });

/** Shifts since a date, newest first: a boss gets everyone's, an employee their own (the database decides). */
export async function getShifts(sinceIso: string): Promise<Shift[]> {
  const { data, error } = await supabase.from('time_shifts').select('*').or(`started_at.gte.${sinceIso},ended_at.is.null`).order('started_at', { ascending: false }).limit(1000);
  if (error) throw new Error('The time clock is not available right now.');
  return (data ?? []) as Shift[];
}
export async function getSites(): Promise<JobSite[]> {
  const { data } = await supabase.from('crew_sites').select('job_id,name,address,lat,lng').order('name');
  return (data ?? []) as JobSite[];
}

/** Whether this account may try 3D from drawings (the server still checks every read). */
export function useTry3d(userId: string | undefined) {
  const [yes, set] = useState(false);
  useEffect(() => { if (userId) rpc<boolean>('can_try_3d').then((v) => set(v === true), () => set(false)); }, [userId]);
  return !!userId && yes;
}

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((f) => f());
/** Whether the signed-in account is an employee. undefined while finding out; null when it cannot be read. */
export function useCrew(userId: string | undefined) {
  const [state, setState] = useState<{ who?: string; crew: Crew | null }>({ crew: null });
  const load = useCallback(() => {
    if (!userId) return;
    myCrew().then((crew) => setState({ who: userId, crew }), () => setState({ who: userId, crew: null }));
  }, [userId]);
  useEffect(() => { load(); listeners.add(load); return () => { listeners.delete(load); }; }, [load]);
  return { crew: !userId ? null : state.who === userId ? state.crew : undefined, refresh: load };
}
