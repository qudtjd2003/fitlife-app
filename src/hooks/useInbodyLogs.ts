import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export type InbodyLog = {
  id: string;
  measured_date: string;
  weight_kg: number;
  muscle_kg: number;
  body_fat_pct: number;
  note: string;
};

export type InbodyInput = Omit<InbodyLog, 'id'>;

export function useInbodyLogs() {
  const [logs, setLogs] = useState<InbodyLog[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('inbody_logs')
      .select('*')
      .order('measured_date', { ascending: false });
    if (error) {
      console.error('inbody_logs load', error);
    }
    setLogs((data ?? []) as InbodyLog[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(
    async (input: InbodyInput) => {
      const { data, error } = await supabase
        .from('inbody_logs')
        .insert(input)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      await load();
      return data as InbodyLog;
    },
    [load],
  );

  const remove = useCallback(
    async (id: string) => {
      const { error } = await supabase.from('inbody_logs').delete().eq('id', id);
      if (error) throw error;
      await load();
    },
    [load],
  );

  return { logs, loading, add, remove, reload: load };
}
