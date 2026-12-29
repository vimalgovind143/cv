export default function Loading() {
  return (
    <div role="status" className="l-row pt-8 md:pt-14">
      <span className="sr-only">Loading</span>
      <div className="l-wide" aria-hidden="true">
        <div className="bg-muted h-11 w-3/4" />
        <div className="bg-muted mt-3 h-11 w-1/2" />
        <div className="bg-muted mt-8 h-4 w-full max-w-[36rem]" />
        <div className="bg-muted mt-3 h-4 w-5/6 max-w-[30rem]" />
      </div>
    </div>
  );
}
