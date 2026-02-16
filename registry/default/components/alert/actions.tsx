import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/registry/default/ui/alert/radix";
import { Button } from "@/registry/default/ui/button/radix";
import { RiAlertFill } from "@remixicon/react";

export default function AlertDemo() {
  return (
    <div className="flex flex-col items-center w-full lg:max-w-[75%] gap-6">
      <Alert variant="primary" close={false}>
        <AlertIcon>
          <RiAlertFill />
        </AlertIcon>
        <AlertContent>
          <AlertTitle>Example Alert Title</AlertTitle>
          <AlertDescription>
            <p>
              Insert the alert description here. This is an example of a
              two-line message for better visual clarity.
            </p>
            <div className="space-x-3.5">
              <Button variant="outline" size="md">
                Upgrade
              </Button>
              <Button variant="outline" size="md">
                Dismiss
              </Button>
            </div>
          </AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="destructive" appearance="light" close={false}>
        <AlertIcon>
          <RiAlertFill />
        </AlertIcon>
        <AlertContent>
          <AlertTitle>Example Alert Title</AlertTitle>
          <AlertDescription>
            <p>
              Insert the alert description here. This is an example of a
              two-line message for better visual clarity.
            </p>
            <div className="space-x-3.5">
              <Button variant="destructive" size="md">
                Upgrade
              </Button>
              <Button variant="link" size="md">
                Dismiss
              </Button>
            </div>
          </AlertDescription>
        </AlertContent>
      </Alert>
    </div>
  );
}
