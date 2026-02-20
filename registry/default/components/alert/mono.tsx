import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertAction,
} from "@/registry/default/ui/alert/base";
import { Button } from "@/registry/default/ui/button/radix";
import {
  RiCheckboxCircleFill,
  RiErrorWarningFill,
  RiNotificationFill,
  RiSpam3Fill,
  RiSpamFill,
} from "@remixicon/react";

export default function AlertDemo() {
  return (
    <div className="flex flex-col items-center w-full lg:max-w-[75%] gap-6">
      <Alert>
        <RiNotificationFill />

        <AlertTitle>This is a primary alert</AlertTitle>
        <AlertDescription>
          Enable it under your profile settings to get started.
        </AlertDescription>
        <AlertAction>
          <Button variant="link" size="sm" className="flex mt-0.5">
            Upgrade
          </Button>
        </AlertAction>
      </Alert>

      <Alert>
        <RiCheckboxCircleFill />
        <AlertTitle>This is a success alert</AlertTitle>
        <AlertAction>
          <Button variant="default" size="sm" className="flex mt-0.5">
            Upgrade
          </Button>
        </AlertAction>
      </Alert>
    </div>
  );
}
