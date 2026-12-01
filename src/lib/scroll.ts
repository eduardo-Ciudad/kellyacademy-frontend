export function shouldResetScroll(previousPathname: string, pathname: string) {
  const isRepertorioPath = (value: string) =>
    /^\/repertorio(?:\/[^/]+)?\/?$/.test(value);

  return (
    previousPathname !== pathname &&
    !(isRepertorioPath(previousPathname) && isRepertorioPath(pathname))
  );
}
