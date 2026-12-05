export function FooterRights({ rights }: { rights: string }) {
  return (
    <div className="border-t border-on-primary/20 py-5">
      <p className="text-center text-sm text-on-primary/80">{rights}</p>
    </div>
  );
}
