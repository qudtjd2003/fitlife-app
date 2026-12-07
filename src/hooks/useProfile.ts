import { useCallback, useEffect, useState } from 'react';
import { supabase, type Profile } from '@/lib/supabase';

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) {
      console.error('profile load error', error);
    }
    setProfile(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (input: { age: number; height: number; weight: number; target_goal: string }) => {
      if (profile) {
        const { data, error } = await supabase
          .from('profiles')
          .update({
            age: input.age,
            height: input.height,
            weight: input.weight,
            target_goal: input.target_goal,
            updated_at: new Date().toISOString(),
          })
          .eq('id', profile.id)
          .select()
          .maybeSingle();
        if (error) throw error;
        if (data) setProfile(data);
        return data;
      }
      const { data, error } = await supabase
        .from('profiles')
        .insert({
          age: input.age,
          height: input.height,
          weight: input.weight,
          target_goal: input.target_goal,
        })
        .select()
        .maybeSingle();
      if (error) throw error;
      if (data) setProfile(data);
      return data;
    },
    [profile],
  );

  return { profile, loading, save, reload: load };
}
