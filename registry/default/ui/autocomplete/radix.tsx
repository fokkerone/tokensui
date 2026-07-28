"use client";

import "./tokens.css";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import { type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import {
  autocompleteInputVariants,
  autocompleteControlVariants,
  autocompleteIconVariants,
  autocompletePositionerVariants,
  autocompletePopupVariants,
  autocompleteListVariants,
  autocompleteRowVariants,
  autocompleteItemVariants,
  autocompleteStatusVariants,
  autocompleteGroupLabelVariants,
  autocompleteEmptyVariants,
  autocompleteClearVariants,
  autocompleteSeparatorVariants,
} from "./variants";

// Root - Groups all parts of the autocomplete
function Autocomplete({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Root>) {
  return <AutocompletePrimitive.Root data-slot="autocomplete" {...props} />;
}

// Value - Displays the selected value
function AutocompleteValue({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Value>) {
  return (
    <AutocompletePrimitive.Value data-slot="autocomplete-value" {...props} />
  );
}

// Input and Clear controls
function AutocompleteControl({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <span
      data-slot="autocomplete-control"
      className={cn(autocompleteControlVariants(), className)}
      {...props}
    />
  );
}

// Trigger - A button that opens the autocomplete
function AutocompleteTrigger({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Trigger>) {
  return (
    <AutocompletePrimitive.Trigger
      data-slot="autocomplete-trigger"
      {...props}
    />
  );
}

// Input - The input element for typing
function AutocompleteInput({
  className,
  variant = "md",
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Input> &
  VariantProps<typeof autocompleteInputVariants>) {
  return (
    <AutocompletePrimitive.Input
      data-slot="autocomplete-input"
      data-variant={variant}
      className={cn(autocompleteInputVariants({ variant }), className)}
      {...props}
    />
  );
}

// Icon - An icon element for the autocomplete
function AutocompleteIcon({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Icon>) {
  return (
    <AutocompletePrimitive.Icon
      data-slot="autocomplete-icon"
      className={cn(autocompleteIconVariants(), className)}
      {...props}
    />
  );
}

// Status - Displays the status of the autocomplete
function AutocompleteStatus({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Status>) {
  return (
    <AutocompletePrimitive.Status
      data-slot="autocomplete-status"
      className={cn(autocompleteStatusVariants(), className)}
      {...props}
    />
  );
}

// Portal - A portal element that moves the popup to a different part of the DOM
function AutocompletePortal({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Portal>) {
  return (
    <AutocompletePrimitive.Portal data-slot="autocomplete-portal" {...props} />
  );
}

// Backdrop - An overlay displayed beneath the autocomplete popup
function AutocompleteBackdrop({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Backdrop>) {
  return (
    <AutocompletePrimitive.Backdrop
      data-slot="autocomplete-backdrop"
      {...props}
    />
  );
}

// Positioner - Positions the autocomplete popup against the input
function AutocompletePositioner({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Positioner>) {
  return (
    <AutocompletePrimitive.Positioner
      data-slot="autocomplete-positioner"
      className={cn(autocompletePositionerVariants(), className)}
      {...props}
    />
  );
}

// Popup - A container for the autocomplete options
function AutocompletePopup({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Popup>) {
  return (
    <AutocompletePrimitive.Popup
      data-slot="autocomplete-popup"
      className={cn(autocompletePopupVariants(), className)}
      {...props}
    />
  );
}

// List - A container for the autocomplete options
function AutocompleteList({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.List>) {
  return (
    <AutocompletePrimitive.List
      data-slot="autocomplete-list"
      className={cn(autocompleteListVariants(), className)}
      {...props}
    />
  );
}

// Collection - A collection of autocomplete items
function AutocompleteCollection({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Collection>) {
  return (
    <AutocompletePrimitive.Collection
      data-slot="autocomplete-collection"
      {...props}
    />
  );
}

// Row - A row container for autocomplete items
function AutocompleteRow({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Row>) {
  return (
    <AutocompletePrimitive.Row
      data-slot="autocomplete-row"
      className={cn(autocompleteRowVariants(), className)}
      {...props}
    />
  );
}

// Item - An individual selectable option in the autocomplete
function AutocompleteItem({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Item>) {
  return (
    <AutocompletePrimitive.Item
      data-slot="autocomplete-item"
      className={cn(autocompleteItemVariants(), className)}
      {...props}
    />
  );
}

export interface AutocompleteContentProps extends React.ComponentProps<
  typeof AutocompletePrimitive.Popup
> {
  align?: AutocompletePrimitive.Positioner.Props["align"];
  sideOffset?: AutocompletePrimitive.Positioner.Props["sideOffset"];
  alignOffset?: AutocompletePrimitive.Positioner.Props["alignOffset"];
  side?: AutocompletePrimitive.Positioner.Props["side"];
  showBackdrop?: boolean;
}

function AutocompleteContent({
  className,
  children,
  showBackdrop = false,
  align = "start",
  sideOffset = 4,
  alignOffset = 0,
  side = "bottom",
  ...props
}: AutocompleteContentProps) {
  return (
    <AutocompletePortal>
      {showBackdrop && <AutocompleteBackdrop />}
      <AutocompletePositioner
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        side={side}
      >
        <AutocompletePopup className={className} {...props}>
          {children}
        </AutocompletePopup>
      </AutocompletePositioner>
    </AutocompletePortal>
  );
}

// Group - Groups related autocomplete items with the corresponding label
function AutocompleteGroup({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Group>) {
  return (
    <AutocompletePrimitive.Group data-slot="autocomplete-group" {...props} />
  );
}

// GroupLabel - An accessible label that is automatically associated with its parent group
function AutocompleteGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.GroupLabel>) {
  return (
    <AutocompletePrimitive.GroupLabel
      data-slot="autocomplete-group-label"
      className={cn(autocompleteGroupLabelVariants(), className)}
      {...props}
    />
  );
}

// Empty - A component to display when no options are available
function AutocompleteEmpty({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Empty>) {
  return (
    <AutocompletePrimitive.Empty
      data-slot="autocomplete-empty"
      className={cn(autocompleteEmptyVariants(), className)}
      {...props}
    />
  );
}

// Clear - A button to clear the input value
function AutocompleteClear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Clear>) {
  return (
    <AutocompletePrimitive.Clear
      data-slot="autocomplete-clear"
      className={cn(autocompleteClearVariants(), className)}
      {...props}
    >
      {children ? children : <X className="size-3.5" />}
    </AutocompletePrimitive.Clear>
  );
}

// Arrow - Displays an element positioned against the autocomplete anchor
function AutocompleteArrow({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Arrow>) {
  return (
    <AutocompletePrimitive.Arrow data-slot="autocomplete-arrow" {...props} />
  );
}

// Separator - A separator element accessible to screen readers
function AutocompleteSeparator({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Separator>) {
  return (
    <AutocompletePrimitive.Separator
      data-slot="autocomplete-separator"
      className={cn(autocompleteSeparatorVariants(), className)}
      {...props}
    />
  );
}

export {
  Autocomplete,
  AutocompleteControl,
  AutocompleteValue,
  AutocompleteTrigger,
  AutocompleteInput,
  AutocompleteIcon,
  AutocompleteStatus,
  AutocompletePortal,
  AutocompleteBackdrop,
  AutocompletePositioner,
  AutocompletePopup,
  AutocompleteList,
  AutocompleteCollection,
  AutocompleteRow,
  AutocompleteItem,
  AutocompleteContent,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteEmpty,
  AutocompleteClear,
  AutocompleteArrow,
  AutocompleteSeparator,
};
