// Re-mounts on every navigation, so each page fades up into place like the reference site.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
