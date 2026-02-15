import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertAction,
} from "@/registry/default/ui/alert/base";
import { Button } from "@/registry/default/ui/button/radix";
import { InfoIcon } from "lucide-react";

export default function Component() {
  return (
    <div className="flex flex-col items-center w-full lg:max-w-[75%] gap-6">
      <Alert>
        <InfoIcon />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
          You can add components and dependencies to your app using the cli.
        </AlertDescription>
        <AlertAction>
          <Button variant="outline">Enable</Button>
        </AlertAction>
      </Alert>
    </div>
  );
}
