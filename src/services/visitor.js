import supabase from "./supabase";

/*
  Visitors sign in anonymously (Supabase anonymous sign-in) and get a
  read-only tour. This file is the app-side gate; the real guarantee is the
  row-level security in supabase/visitor-readonly.sql, because the anon key is
  public and anyone can call the database directly.
*/

export const VISITOR_MESSAGE = "This is a read-only demo. Sign in as staff to make changes";

export const isVisitorUser = (user) => Boolean(user?.is_anonymous);

export async function signInAsVisitor() {
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) {
    if (error.code === "anonymous_provider_disabled")
      throw new Error("The demo is not switched on yet. Enable anonymous sign-ins in Supabase");
    throw new Error(error.message);
  }
  return data;
}

/* Call first in every function that writes */
export async function assertCanWrite() {
  const { data } = await supabase.auth.getSession();
  if (isVisitorUser(data.session?.user)) throw new Error(VISITOR_MESSAGE);
}
