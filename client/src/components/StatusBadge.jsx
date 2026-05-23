export default function StatusBadge({ status }) {
  const cls = `badge badge-${(status || "unknown").replace(/_/g, "-")}`;
  return <span className={cls}>{status}</span>;
}
