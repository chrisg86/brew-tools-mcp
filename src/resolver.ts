export function resolvePath(path: string, args: any) {
  return path.replace(/:([a-zA-Z_]+)/g, (_, key) => {
    if (!(key in args)) {
      throw new Error(`Missing required parameter: ${key}`);
    }
    return args[key];
  });
}
