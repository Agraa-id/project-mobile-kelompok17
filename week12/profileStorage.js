import AsyncStorage from '@react-native-async-storage/async-storage';
import { requireSupabase } from '../supabaseClient';

export const PROFILE_KEY = 'lapangan.profile';

export function toProfile(user) {
  return {
    name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Pemain',
    email: user.email || '',
  };
}

export async function saveProfile(user) {
  const profile = toProfile(user);
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  return profile;
}

export async function updateUserProfile(name) {
  const client = requireSupabase();
  const { data, error } = await client.auth.updateUser({
    data: { full_name: name.trim() },
  });
  if (error) throw error;
  if (!data.user) throw new Error('Profil tidak dapat diperbarui.');
  return saveProfile(data.user);
}
