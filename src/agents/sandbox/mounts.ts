export const SANDBOX_MOUNT_FORMAT_VERSION = 2;

export function buildManagedBindMount(params: {
  hostPath: string;
  containerPath: string;
  readOnly?: boolean;
}) {
  const options = [params.readOnly ? "ro" : null, "z"].filter((value): value is string =>
    Boolean(value),
  );
  return `${params.hostPath}:${params.containerPath}:${options.join(",")}`;
}
