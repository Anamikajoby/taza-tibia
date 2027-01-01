import { SkeletonBox } from "@/components/Skeleton";

export default function ReservationLoading() {
  return (
    <main aria-busy="true" aria-label="Loading reservations">
      <SkeletonBox height={14} width={160} />
      <div style={{ marginTop: 12 }}>
        <SkeletonBox height={42} width="55%" />
      </div>
      <div style={{ marginTop: 16, marginBottom: 30 }}>
        <SkeletonBox height={18} width="65%" />
      </div>

      <div className="two-col">
        <div className="panel" style={{ display: "grid", gap: 16 }}>
          <SkeletonBox height={24} width="45%" />
          <div className="form-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonBox key={i} height={46} width="100%" />
            ))}
          </div>
          <SkeletonBox height={100} width="100%" />
          <div className="form-actions">
            <SkeletonBox height={44} width={160} />
            <SkeletonBox height={44} width={180} />
          </div>
        </div>

        <div className="panel" style={{ display: "grid", gap: 14 }}>
          <SkeletonBox height={24} width="50%" />
          <SkeletonBox height={16} width="90%" />
          <SkeletonBox height={16} width="75%" />
          <SkeletonBox height={16} width="80%" />
        </div>
      </div>
    </main>
  );
}
