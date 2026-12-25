import { useCallback, useEffect, useState } from 'react';

// Загрузка с состояниями «ждём», «ошибка» и повтором.
export function useAsync(task, key) {
  const [state, setState] = useState({});

  const load = useCallback(() => {
    setState({ loading: true });
    task().then(
      (data) => setState({ data }),
      (error) => setState({ error: error.message }),
    );
  }, [key]);

  useEffect(load, [load]);

  return { loading: !state.data && !state.error, ...state, retry: load };
}
