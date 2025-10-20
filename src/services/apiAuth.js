import { supabase } from "./supabase";

export async function signIn({ email, password }) {
  let { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function signUp({ email, password, fullname, phone_number }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullname,
        phone_number,
      },
    },
  });
  // console.log(error);
  // console.log(data);

  if (error) throw new Error(error.message);

  return data;
}
