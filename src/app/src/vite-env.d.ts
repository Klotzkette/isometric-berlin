/// <reference types="vite/client" />

declare module "lucide-react/dist/esm/icons/*.js" {
  import type { ComponentType, SVGProps } from "react";

  const Icon: ComponentType<SVGProps<SVGSVGElement>>;
  export default Icon;
}

declare module "*RequiredSiteEnvelopesV209?required-family=drawn" {
  export const addRequiredSiteEnvelopesV209Steps: typeof import("./RequiredSiteEnvelopesV209").addRequiredSiteEnvelopesV209Steps;
}

declare module "*RequiredSiteEnvelopesV209?required-family=minecraft" {
  export const addRequiredSiteEnvelopesV209Steps: typeof import("./RequiredSiteEnvelopesV209").addRequiredSiteEnvelopesV209Steps;
}
