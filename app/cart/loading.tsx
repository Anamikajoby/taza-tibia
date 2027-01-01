import { SkeletonBox } from "@/components/Skeleton";

export default function CartLoading() {
  return (
    <main aria-busy="true" aria-label="Loading basket">
      <SkeletonBox height={14} width={160} />
      <div style={{ marginTop: 12 }}>
        <SkeletonBox height={42} width="35%" />
      </div>
      <div style={{ marginTop: 16, marginBottom: 30 }}>
        <SkeletonBox height={18} width="55%" />
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {[0, 1].map((i) => (
            <div key={i} className="cart-item">
              <SkeletonBox height={95} width={95} />
              <div style={{ flex: 1, display: "grid", gap: 8 }}>
                <SkeletonBox height={20} width="50%" />
                <SkeletonBox height={14} width="30%" />
                <SkeletonBox height={28} width={110} />
              </div>
              <SkeletonBox height={20} width={50} />
            </div>
          ))}
        </div>

        <div className="panel cart-summary" style={{ display: "grid", gap: 14 }}>
          <SkeletonBox height={24} width="60%" />
          <SkeletonBox height={18} width="100%" />
          <SkeletonBox height={18} width="100%" />
          <SkeletonBox height={24} width="100%" />
          <SkeletonBox height={44} width="100%" />
        </div>
      </div>
    </main>
  );
}
