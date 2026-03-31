import { describe, expect, it } from "vitest";
import { computeSandboxConfigHash } from "./config-hash.js";
import { buildManagedBindMount, SANDBOX_MOUNT_FORMAT_VERSION } from "./mounts.js";
import type { SandboxDockerConfig } from "./types.js";

describe("sandbox mounts", () => {
  it("adds SELinux relabeling to managed workspace mounts", () => {
    expect(
      buildManagedBindMount({
        hostPath: "/tmp/openclaw-workspace",
        containerPath: "/workspace",
      }),
    ).toBe("/tmp/openclaw-workspace:/workspace:z");
    expect(
      buildManagedBindMount({
        hostPath: "/tmp/openclaw-agent",
        containerPath: "/agent",
        readOnly: true,
      }),
    ).toBe("/tmp/openclaw-agent:/agent:ro,z");
  });

  it("changes the sandbox config hash when the mount format version changes", () => {
    const baseInput = {
      docker: {
        image: "openclaw-sandbox:bookworm-slim",
        containerPrefix: "openclaw-sbx-",
        workdir: "/workspace",
        readOnlyRoot: false,
        tmpfs: [],
        network: "none",
        capDrop: [],
      } satisfies SandboxDockerConfig,
      workspaceAccess: "rw" as const,
      workspaceDir: "/tmp/openclaw-workspace",
      agentWorkspaceDir: "/tmp/openclaw-workspace",
    };

    expect(
      computeSandboxConfigHash({
        ...baseInput,
        mountFormatVersion: SANDBOX_MOUNT_FORMAT_VERSION,
      }),
    ).not.toBe(
      computeSandboxConfigHash({
        ...baseInput,
        mountFormatVersion: SANDBOX_MOUNT_FORMAT_VERSION - 1,
      }),
    );
  });
});
