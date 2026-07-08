interface AppLoadingProps {
  label?: string;
}

export function AppLoading({ label = "Đang dựng mô hình kết cấu..." }: AppLoadingProps) {
  return (
    <div className="app-loading" role="status" aria-live="polite">
      <div className="loading-frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <strong>{label}</strong>
    </div>
  );
}
