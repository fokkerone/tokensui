import { Alert, AlertTitle } from "@/registry/default/ui/alert/base";
import { RiAlertFill } from "@remixicon/react";

export default function Component() {
  return (
    <div className="flex flex-col items-center w-full lg:max-w-[75%] gap-6">
      <Alert variant="primary" appearance="outline" size="sm">
        <RiAlertFill />

        <AlertTitle>This is a small size alert</AlertTitle>
      </Alert>
      <Alert variant="primary" appearance="outline">
        <RiAlertFill />

        <AlertTitle>This is a medium size alert</AlertTitle>
      </Alert>
      <Alert variant="primary" appearance="outline" size="lg">
        <RiAlertFill />

        <AlertTitle>This is a large size alert</AlertTitle>
      </Alert>
    </div>
  );
}
