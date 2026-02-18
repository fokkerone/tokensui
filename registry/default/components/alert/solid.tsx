import {
  Alert,
  AlertTitle,
  AlertAction,
} from "@/registry/default/ui/alert/base";
import { Button } from "@/registry/default/ui/button/base";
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
        <AlertAction>
          <Button variant="link" size="sm" className="flex mt-0.5">
            Upgrade
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="success">
        <RiCheckboxCircleFill />

        <AlertTitle>This is a success alert</AlertTitle>
        <AlertAction>
          <Button variant="link" size="sm" className="flex mt-0.5">
            Upgrade
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="destructive">
        <RiErrorWarningFill />

        <AlertTitle>This is a destructive alert</AlertTitle>
        <AlertAction>
          <Button variant="outline" size="sm" className="flex mt-0.5">
            Upgrade
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="info">
        <RiSpamFill />

        <AlertTitle>This is an info alert</AlertTitle>
        <AlertAction>
          <Button variant="outline" size="sm" className="flex mt-0.5">
            Upgrade
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="warning">
        <RiSpam3Fill />

        <AlertTitle>This is a warning alert</AlertTitle>
        <AlertAction>
          <Button variant="outline" size="sm" className="flex mt-0.5">
            Upgrade
          </Button>
        </AlertAction>
      </Alert>
    </div>
  );
}
