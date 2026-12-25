// Показывает загрузку или ошибку с кнопкой «Повторить».
export default function Status({ loading, error, retry }) {
  if (loading) return <p className="card">Загружаем…</p>;
  return (
    <div className="card" role="alert">
      <p className="bad">{error}</p>
      <button onClick={retry}>Повторить</button>
    </div>
  );
}
