// Supabase connection. If .env is missing, returns null and the app runs in browser-only demo mode.
import { createClient } from '@supabase/supabase-js';

export function makeDb() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  // persistSession/autoRefreshToken true: once someone signs in (any device), that device stays
  // signed in (session saved to its own browser storage) until they sign out.
  // flowType 'pkce': Google OAuth returns to ?code=… (not #access_token=…, which would clash with the #tab router).
  const sb = createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, flowType: 'pkce' } });
  const IMG_BUCKET = 'product-images';
  return {
    auth: {
      // Tier 1 — Google (Gmail) OAuth: redirects to Google and back to this page.
      async signInWithGoogle() {
        const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
        if (error) throw error;
      },
      // email = any Gmail (or other) address, password = whatever the owner picks. (fallback login)
      async signUp(email, password) {
        const { data, error } = await sb.auth.signUp({ email, password });
        if (error) throw error;
        return data; // data.session is null if the Supabase project requires email confirmation
      },
      async signIn(email, password) {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data;
      },
      // owner comes back from staff mode: re-check the account password (no PIN for the owner)
      async reauth(password) {
        const { data: u, error: e1 } = await sb.auth.getUser();
        if (e1 || !u || !u.user || !u.user.email) throw new Error('no_email');
        const { error } = await sb.auth.signInWithPassword({ email: u.user.email, password });
        if (error) throw error;
      },
      // forgot password: e-mail a code (put {{ .Token }} in the Supabase "Reset Password" e-mail template), then set a new password
      async sendReset(email) {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
        if (error) throw error;
      },
      async verifyReset(email, token) {
        const { error } = await sb.auth.verifyOtp({ email, token, type: 'recovery' });
        if (error) throw error;
      },
      async setPassword(password) {
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error;
      },
      async signOut() { await sb.auth.signOut(); },
      async getSession() { const { data } = await sb.auth.getSession(); return data.session; },
      onChange(cb) { sb.auth.onAuthStateChange((evt, session) => cb(session, evt)); },
    },
    // Tier 2 — PIN system: every PIN check / staff change is a PostgreSQL function (supabase/auth.sql)
    async rpc(fn, args) {
      const { data, error } = await sb.rpc(fn, args || {});
      if (error) throw error;
      return data;
    },
    async myStore() {                       // null = signed in with Gmail but no store set up yet
      const { data, error } = await sb.from('stores').select('id,name').maybeSingle();
      if (error) throw error;
      return data;
    },
    async staffList() {                     // columns listed explicitly: pin_hash is not readable
      const { data, error } = await sb.from('staff_members').select('id,name,role').order('created_at', { ascending: true });
      if (error) throw error;
      return data;
    },
    async uploadImage(path, blob) {
      const { error } = await sb.storage.from(IMG_BUCKET).upload(path, blob, { upsert: true, contentType: 'image/jpeg', cacheControl: '31536000' });
      if (error) throw error;
      const { data } = sb.storage.from(IMG_BUCKET).getPublicUrl(path);
      return data.publicUrl + '?v=' + Date.now();
    },
    async fetchTable(table, orderBy, ascending, opt = {}) {
      const rows = [];
      const step = 1000;
      for (let from = 0; ; from += step) {
        let q = sb.from(table).select('*').order(orderBy, { ascending });
        if (opt.gte) q = q.gte(opt.gte[0], opt.gte[1]);
        const max = opt.limit ? Math.min(step, opt.limit - rows.length) : step;
        const { data, error } = await q.range(from, from + max - 1);
        if (error) throw error;
        rows.push(...data);
        if (data.length < max || (opt.limit && rows.length >= opt.limit)) break;
      }
      return rows;
    },
    async upsert(table, rows, key) {
      const { error } = await sb.from(table).upsert(rows, { onConflict: key });
      if (error) throw error;
    },
    async insert(table, row) {
      const { error } = await sb.from(table).insert(row);
      if (error) throw error;
    },
    async remove(table, key, values) {
      const { error } = await sb.from(table).delete().in(key, values);
      if (error) throw error;
    },
  };
}