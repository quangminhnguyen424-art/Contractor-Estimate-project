// 3D from drawings: reads the pages of a drawing set with the owner's key, which never leaves the server.
// Everything it decides is in _shared/houseHandler.ts and _shared/houseRead.ts, where the tests can reach it.
import { createClient } from 'npm:@supabase/supabase-js@2';

import { handleHouse } from '../_shared/houseHandler.ts';

const URL_ = Deno.env.get('SUPABASE_URL')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const admin = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

Deno.serve((req) => handleHouse(req, {
  env: (name) => Deno.env.get(name),
  user: async (r) => {
    const client = createClient(URL_, ANON, { global: { headers: { Authorization: r.headers.get('Authorization') ?? '' } } });
    return (await client.auth.getUser()).data.user?.id ?? null;
  },
  rpc: (name, args) => admin.rpc(name, args),
  fetch,
}));
