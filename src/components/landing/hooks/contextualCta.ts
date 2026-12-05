export function shouldShowStickyCta({
  pastHeroCta,
  equivalentCtaVisible,
  zoneDominant,
  overlayOpen,
}: {
  pastHeroCta: boolean;
  equivalentCtaVisible: boolean;
  zoneDominant: boolean;
  overlayOpen: boolean;
}) {
  return pastHeroCta && !equivalentCtaVisible && !zoneDominant && !overlayOpen;
}
