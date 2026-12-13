import * as React from "react";
import Link from "next/link";
import { getMDXComponent } from "next-contentlayer2/hooks";
import { cn } from "@/registry/default/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion/base";
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/registry/default/ui/alert/base";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs/base";
import { BookOpenCheck, CircleAlert, Minus } from "lucide-react";
import {
  ComponentCode,
  ComponentExamples,
  ExampleCodesProps,
  ExamplePreviewProps,
} from "@/config/types";
import { Callout } from "@/components/callout";
import { FrameworkDocs } from "@/components/framework-docs";
import { CopyButtonIsland } from "@/components/islands/copy-button-island";
import { ComponentPreviewIsland } from "@/components/islands/component-preview-island";
import { ComponentSourceIsland } from "@/components/islands/component-source-island";
import { PopoverInfoIsland } from "@/components/islands/popover-info-island";
import CliCommands from "@/components/cli-commands";
import { ComponentTokens } from "@/components/component-tokens";

// Static MDX components that work without client-side JS
const createComponents = (
  componentExamples: ComponentExamples | undefined,
  componentCode: ComponentCode | undefined,
) => ({
  ExamplePreview: ({ path, ...props }: ExamplePreviewProps) => {
    if (!componentExamples) return null;
    const example = componentExamples[path];
    if (!example) {
      console.warn(`No preview item found for path: ${path}`);
      return null;
    }
    return (
      <ComponentPreviewIsland
        {...props}
        path={path}
        code={example.code}
        highlightedCode={example.highlightedCode}
      />
    );
  },
  ComponentPreview: ({ name, ...props }: ExampleCodesProps) => {
    if (!componentCode) return null;
    const code = componentCode[name];
    if (!code) {
      console.log(`No preview item found for path: ${name}`);
      return null;
    }
    return (
      <ComponentSourceIsland
        {...props}
        name={name}
        code={code.code}
        highlightedCode={code.highlightedCode}
      />
    );
  },
  Na: () => (
    <Minus className="text-accent-foreground size-3.5" strokeWidth="1" />
  ),
  PopoverInfo: PopoverInfoIsland,
  CliCommands,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertContent,
  AlertDescription,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Minus,
  BookOpenCheck,
  CircleAlert,
  h1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className={cn(
        "font-heading mt-2 scroll-m-20 text-2xl font-bold",
        className,
      )}
      {...props}
    />
  ),
  h2: ({
    children,
    className,
    ...props
  }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className={cn(
        "font-heading mt-12 scroll-m-15 text-xl font-semibold tracking-tight first:mt-0",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
    </h2>
  ),
  h3: ({
    children,
    className,
    ...props
  }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className={cn(
        "font-heading mt-8 scroll-m-20 text-lg font-semibold tracking-tight",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
    </h3>
  ),
  h4: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      className={cn(
        "font-heading mt-8 scroll-m-20 text-base font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  ),
  h5: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h5
      className={cn(
        "mt-8 scroll-m-20 text-lg font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  ),
  h6: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h6
      className={cn(
        "mt-8 scroll-m-20 text-base font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  ),
  a: ({ className, ...props }: React.HTMLAttributes<HTMLAnchorElement>) => (
    <a
      className={cn("font-medium underline underline-offset-4", className)}
      {...props}
    />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className={cn("leading-7 [&:not(:first-child)]:mt-6", className)}
      {...props}
    />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn("my-6 ml-6 list-disc", className)} {...props} />
  ),
  ol: ({ className, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className={cn("my-6 ml-6 list-decimal", className)} {...props} />
  ),
  li: ({ className, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className={cn("mt-2", className)} {...props} />
  ),
  blockquote: ({
    className,
    ...props
  }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className={cn(
        "mt-6 border-l-2 pl-6 italic [&>*]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  ),
  img: ({
    className,
    alt,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={cn("rounded-md border", className)} alt={alt} {...props} />
  ),
  hr: ({ ...props }) => <hr className="my-4 md:my-8" {...props} />,
  table: ({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full overflow-y-auto">
      <table className={cn("w-full", className)} {...props} />
    </div>
  ),
  tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr
      className={cn("m-0 border-t p-0 even:bg-muted", className)}
      {...props}
    />
  ),
  th: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className={cn(
        "border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className={cn(
        "border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  pre: ({
    className,
    __rawString__,
    __withMeta__,
    __src__,
    ...props
  }: React.HTMLAttributes<HTMLPreElement> & {
    __rawString__?: string;
    __withMeta__?: boolean;
    __src__?: string;
  }) => {
    return (
      <div className="not-prose relative my-4">
        <pre
          className={cn(
            "max-h-[650px] overflow-x-auto rounded-lg border bg-muted py-4 px-4",
            className,
          )}
          {...props}
        />
        {__rawString__ && (
          <CopyButtonIsland
            value={__rawString__}
            className="absolute right-4 top-4"
          />
        )}
      </div>
    );
  },
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code
      className={cn(
        "relative rounded border bg-muted/50 px-[0.3rem] py-[0.2rem] font-mono text-[0.92em]",
        className,
      )}
      {...props}
    />
  ),
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
    <h3
      className={cn(
        "font-heading mt-8 scroll-m-20 text-xl font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  ),
  Steps: ({ ...props }) => (
    <div
      className="[&>h3]:step steps mb-12 ml-4 border-l pl-8 [counter-reset:step]"
      {...props}
    />
  ),
  Callout,
  Tabs: ({ className, ...props }: React.ComponentProps<typeof Tabs>) => (
    <Tabs className={cn("relative mt-6 w-full", className)} {...props} />
  ),
  TabsList: ({
    className,
    ...props
  }: React.ComponentProps<typeof TabsList>) => (
    <TabsList
      className={cn(
        "flex gap-4 w-full justify-start rounded-none border-b bg-transparent p-0 mb-5",
        className,
      )}
      {...props}
    />
  ),
  TabsTrigger: ({
    className,
    ...props
  }: React.ComponentProps<typeof TabsTrigger>) => (
    <TabsTrigger
      className={cn(
        "relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-zinc-950 dark:data-[state=active]:border-b-zinc-300 data-[state=active]:text-foreground data-[state=active]:shadow-none data-active:bg-background data-active:text-foreground data-active:shadow-xs",
        className,
      )}
      {...props}
    />
  ),
  TabsContent: ({
    className,
    ...props
  }: React.ComponentProps<typeof TabsContent>) => (
    <TabsContent
      className={cn(
        "relative [&_h3.font-heading]:text-base [&_h3.font-heading]:font-semibold",
        className,
      )}
      {...props}
    />
  ),
  FrameworkDocs: ({
    className,
    ...props
  }: React.ComponentProps<typeof FrameworkDocs>) => (
    <FrameworkDocs className={cn(className)} {...props} />
  ),
  Link: ({ className, ...props }: React.ComponentProps<typeof Link>) => (
    <Link
      className={cn(
        "font-medium text-primary hover:text-primary hover:underline hover:underline-offset-2 transition-all",
        className,
      )}
      {...props}
    />
  ),
  LinkedCard: ({ className, ...props }: React.ComponentProps<typeof Link>) => (
    <Link
      className={cn(
        "flex w-full flex-col items-center rounded-xl border bg-card p-6 text-card-foreground shadow-sm transition-colors hover:bg-muted/50 sm:p-10",
        className,
      )}
      {...props}
    />
  ),
  ComponentTokens,
});

interface ServerMdxProps {
  code: string;
  componentExamples?: ComponentExamples;
  componentCode?: ComponentCode;
}

/**
 * Server-side MDX renderer - renders MDX content on the server without requiring client-side JavaScript.
 * Interactive elements like copy buttons and previews are rendered as client islands.
 */
export function ServerMdx({
  code,
  componentExamples,
  componentCode,
}: ServerMdxProps) {
  const Component = getMDXComponent(code);

  return (
    <div className="mdx">
      <Component
        components={createComponents(componentExamples, componentCode)}
      />
    </div>
  );
}
