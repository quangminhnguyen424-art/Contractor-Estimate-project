// 3D house models in the account: saving them, the AI that reads the drawings, and the client's link.
// Models live in their own table, not in the synced workspace, so a phone app that does not know them cannot drop them.
import { COMPANY } from '@/engine/company';
import type { CallHouse } from '@/engine/house/readPlans';
import { cleanFinishes, cleanHouse, type Finishes, type HouseSpec } from '@/engine/house/spec';

import { callFunction, supabase } from './client';

export interface SavedHouse { id: string; name: string; spec: HouseSpec; notes: string[]; updatedAt: string }
export interface HouseShare { id: string; link: string; status: 'open' | 'approved' | 'cancelled'; createdAt: string; approvedAt?: string; by?: string; finishes?: Finishes }

export const callHouse: CallHouse = (body) => callFunction<{ read: string; text: string }>('house', body);

const say = (m?: string) => (/relation .* does not exist|schema cache/i.test(m ?? '') ? '3D models are not switched on for this account yet.' : m || 'Could not reach Studwise cloud.');
export async function listHouses(uid: string): Promise<SavedHouse[]> {
  const { data, error } = await supabase.from('house_models').select('id, name, spec, notes, updated_at').eq('owner', uid).order('updated_at', { ascending: false }).limit(50);
  if (error) throw new Error(say(error.message));
  return (data ?? []).flatMap((r) => { const spec = cleanHouse(r.spec); return spec ? [{ id: r.id as string, name: r.name as string, spec, notes: (Array.isArray(r.notes) ? r.notes : []).filter((n: unknown): n is string => typeof n === 'string'), updatedAt: r.updated_at as string }] : []; });
}
/** Saves a model and returns its id. */
export async function saveHouse(uid: string, h: { id?: string; spec: HouseSpec; notes: string[] }): Promise<string> {
  const row = { name: h.spec.name.slice(0, 80), spec: h.spec, notes: h.notes.slice(0, 60), updated_at: new Date().toISOString() };
  const q = h.id ? supabase.from('house_models').update(row).eq('id', h.id).eq('owner', uid) : supabase.from('house_models').insert({ ...row, owner: uid });
  const { data, error } = await q.select('id').single();
  if (error || !data) throw new Error(say(error?.message));
  return data.id as string;
}
export async function deleteHouse(uid: string, id: string) {
  const { error } = await supabase.from('house_models').delete().eq('id', id).eq('owner', uid);
  if (error) throw new Error(say(error.message));
}

/** What the client gets: the model without the marks that say which sizes were a guess. */
export const clientCopy = (s: HouseSpec, title: string): HouseSpec => ({ ...s, ...(s.before ? { before: clientCopy(s.before, 'Today') } : {}), name: title.slice(0, 80), rooms: s.rooms.map(({ from: _from, ...r }) => r) });
export const houseLink = (token: string) => `${COMPANY.site}/model.html?t=${token}`;
/** Makes the client's link. Older open links to the same model stop working. */
export async function shareHouse(uid: string, modelId: string, spec: HouseSpec, by: { title: string; company: string; phone?: string }): Promise<string> {
  await supabase.from('house_shares').update({ status: 'cancelled' }).eq('owner', uid).eq('model_id', modelId).eq('status', 'open');
  const { data, error } = await supabase.from('house_shares').insert({ owner: uid, model_id: modelId, title: by.title.slice(0, 80), company: by.company.slice(0, 120), company_phone: by.phone?.slice(0, 40) || null, spec: clientCopy(spec, by.title) }).select('token').single();
  if (error || !data) throw new Error(say(error?.message));
  return houseLink(data.token as string);
}
export async function sharesOf(uid: string, modelId: string): Promise<HouseShare[]> {
  const { data, error } = await supabase.from('house_shares').select('id, token, status, created_at, approved_at, approval').eq('owner', uid).eq('model_id', modelId).neq('status', 'cancelled').order('created_at', { ascending: false }).limit(10);
  if (error) throw new Error(say(error.message));
  return (data ?? []).map((r) => { const a = r.approval as { name?: string; finishes?: unknown } | null; return { id: r.id as string, link: houseLink(r.token as string), status: r.status as HouseShare['status'], createdAt: r.created_at as string, ...(r.approved_at ? { approvedAt: r.approved_at as string } : {}), ...(a ? { by: a.name, finishes: cleanFinishes(a.finishes) } : {}) }; });
}
export async function closeShare(uid: string, id: string) {
  const { error } = await supabase.from('house_shares').update({ status: 'cancelled' }).eq('id', id).eq('owner', uid);
  if (error) throw new Error(say(error.message));
}
