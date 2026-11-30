import { useEffect, useState } from 'react';
import api from '../services/api';

export default function useFetch(url, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    api.get(url)
      .then((r) => live && setState({ data: r.data, loading: false, error: null }))
      .catch((e) => live && setState({ data: null, loading: false, error: e }));
    return () => { live = false; };
  }, [url, ...deps]);
  return state;
}
