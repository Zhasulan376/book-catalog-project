export function DetailsLayout({ children }) {
  return <article className="panel details-layout">{children}</article>;
}

DetailsLayout.Content = function DetailsContent({ children }) {
  return <div className="details-content">{children}</div>;
};

DetailsLayout.Actions = function DetailsActions({ children }) {
  return <div className="details-actions">{children}</div>;
};
