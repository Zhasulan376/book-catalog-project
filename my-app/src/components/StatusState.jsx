export function LoadingState() {
  return <p role="status" className="status-message">Каталог жүктелуде...</p>;
}

export function EmptyState({ message = 'Дерек табылмады.' }) {
  return <p className="empty-state">{message}</p>;
}

export function ErrorState({ message }) {
  return <div role="alert" className="alert-error">{message}</div>;
}
