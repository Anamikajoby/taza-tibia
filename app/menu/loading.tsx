import { SkeletonBox } from "@/components/Skeleton";

export default function MenuLoading() {
  return (
    <main aria-busy="true" aria-label="Loading menu">
      <SkeletonBox height={14} width={160} />
      <div style={{ marginTop: 12 }}>
        <SkeletonBox height={42} width="55%" />
      </div>
      <div style={{ marginTop: 16, marginBottom: 30 }}>
        <SkeletonBox height={18} width="70%" />
      </div>

      <div className="filters">
        {[72, 88, 96, 76].map((w, i) => (
          <SkeletonBox key={i} height={38} width={w} />
        ))}
      </div>

      <div className="menu-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="menu-card">
            <SkeletonBox height={220} width="100%" />
            <div className="menu-card-content" style={{ display: "grid", gap: 10 }}>
              <SkeletonBox height={22} width="65%" />
              <SkeletonBox height={14} width="90%" />
              <SkeletonBox height={14} width="75%" />
              <div className="menu-card-bottom" style={{ marginTop: 6 }}>
                <SkeletonBox height={22} width={56} />
                <SkeletonBox height={34} width={110} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
