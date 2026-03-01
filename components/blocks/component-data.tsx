import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/registry/default/ui/card/base";

import { cn } from "@/lib/utils";
import { format } from "date-fns";

export interface BlockDocProps {
  title: string;
  access: string;
  created?: string;
  updated?: string;
  type: string;
  released?: string;
  className?: string;
}

const formatDate = (value: string | undefined) => {
  if (!value) return "N/A";
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return format(d, "yyyy-MM-dd");
};

const ComponentData = (props: BlockDocProps) => {
  const { className } = props;
  return (
    <Card className={cn("rounded-md max-w-64", className)}>
      <CardHeader className="border-b border-muted">
        <CardTitle>
          <h3 className="text-foreground font-bold text-md">Component Data</h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-6 gap-y-2 text-[0.825rem] text-muted-foreground">
          <dt className="overflow-ellipsis col-span-2">Name:</dt>
          <dd className="col-span-4">{props.title}</dd>

          <dt className="overflow-ellipsis col-span-2">Access:</dt>
          <dd className="col-span-4">{props.access}</dd>

          <dt className="overflow-ellipsis col-span-2">Created:</dt>
          <dd className="col-span-4">{formatDate(props.created)}</dd>

          <dt className="overflow-ellipsis col-span-2">Updated:</dt>
          <dd className="col-span-4">{formatDate(props.updated)}</dd>

          <dt className="overflow-ellipsis col-span-2">Released:</dt>
          <dd className="col-span-4">{props.released || "N/A"}</dd>

          <dt className="overflow-ellipsis col-span-2">Type:</dt>
          <dd className="col-span-4">{props.type}</dd>
        </dl>
      </CardContent>
    </Card>
  );
};

// <div className="rounded-md dark:bg-neutral-600 p-4">
//               <h3 className="mb-3 text-sm font-medium">Component Data</h3>
//               <ul className="space-y-2 text-sm">
//                 <li className="flex items-center gap-1">
//                   <span className="font-medium text-muted-foreground">
//                     Name:
//                   </span>
//                   <span>{blockDoc.title}</span>
//                 </li>
//                 <li className="flex items-center gap-1">
//                   <span className="font-medium text-muted-foreground">
//                     Access:
//                   </span>
//                   <span>pro</span>
//                 </li>
//                 <li className="flex items-center gap-1">
//                   <span className="font-medium text-muted-foreground">
//                     Created:
//                   </span>
//                   <span>Oct 1, 2025</span>
//                 </li>
//                 <li className="flex items-center gap-1">
//                   <span className="font-medium text-muted-foreground">
//                     Type:
//                   </span>
//                   <span>block</span>
//                 </li>
//                 <li className="flex items-center gap-1">
//                   <span className="font-medium text-muted-foreground">
//                     Release:
//                   </span>
//                   <span>Oct 2025</span>
//                 </li>
//               </ul>
//             </div>

export { ComponentData };
