export default function Page({ title, children, extraClass = "" }) {
  return (
    <div className={`page ${extraClass}`}>
      {title ? <h1>{title}</h1> : null}
      {children ? <div className="content">{children}</div> : null}
    </div>
  );
}
